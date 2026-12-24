// The live state is an RGBA raster. Each grain is a 4 x 4 group of pixels.
// Two buffers let a step read and write simultaneously. No frame history,
// home coordinates, particle identities, or per-grain flags are used.
enum { COLS = 464, ROWS = 212, SIDE = 4, HEIGHT = ROWS * SIDE };
typedef unsigned Row __attribute__((vector_size(16)));
typedef struct { Row a, b, c, d; } Grain;

static Row image[2][COLS * HEIGHT];
static int shifts[COLS];
static unsigned active;

unsigned *pixels(void) { return (unsigned *)image[active]; }
int *offsets(void) { return shifts; }

static inline Grain load(const Row *r) {
    return (Grain){r[0], r[COLS], r[COLS*2], r[COLS*3]};
}
static inline void put(Row *r, Grain g) {
    r[0] = g.a;
    r[COLS] = g.b;
    r[COLS*2] = g.c;
    r[COLS*3] = g.d;
}
static inline Row fold(Grain g) { return (g.a ^ g.b) ^ (g.c ^ g.d); }
static inline int indexAt(int x, int y) { return y * SIDE * COLS + x; }
static inline int wrap(int x, int len) {
    // Each shear is smaller than the corresponding axis.
    return x < 0 ? x+len : x >= len ? x-len : x;
}
static inline int after(int x, int y, int vertical) {
    if (vertical) y = wrap(y+shifts[x], ROWS);
    else x = wrap(x+shifts[y], COLS);
    return indexAt(x, y);
}

static inline void step(int phase, int vertical, int backward) {
    const Row *src = image[active];
    Row *dst = image[active^1];
    for (int y=phase; y<ROWS; y+=2) {
        int v = y+1 == ROWS ? 0 : y+1;
        for (int x=phase; x<COLS; x+=2) {
            int u = x+1 == COLS ? 0 : x+1;
            int a = indexAt(x, y), b = indexAt(u, y);
            int c = indexAt(u, v), d = indexAt(x, v);
            int ia = after(x, y, vertical), ib = after(u, y, vertical);
            int ic = after(u, v, vertical), id = after(x, v, vertical);

            // Reading from "after" first undoes the shear on the way back.
            Grain A = load(src + (backward ? ia : a));
            Grain B = load(src + (backward ? ib : b));
            Grain C = load(src + (backward ? ic : c));
            Grain D = load(src + (backward ? id : d));

            // The low bit of the sum of all 64 blue samples is unchanged
            // when the four grains trade places. RGBA in WASM is little endian.
            Row q = (fold(A) ^ fold(B)) ^ (fold(C) ^ fold(D));
            unsigned turn = ((q[0] ^ q[1] ^ q[2] ^ q[3]) >> 16) & 1;
            if (backward) { ia=a; ib=b; ic=c; id=d; }

            if (turn ^ backward) {
                put(dst+ia, B); put(dst+ib, C);
                put(dst+ic, D); put(dst+id, A);
            } else {
                put(dst+ia, D); put(dst+ib, A);
                put(dst+ic, B); put(dst+id, C);
            }
        }
    }
    active ^= 1;
}

// Pass the same step index, axis and shear table in either direction.
unsigned *advance(int t, int vertical, int backward) {
    if (backward) {
        if (vertical) step(t&1, 1, 1); else step(t&1, 0, 1);
    } else {
        if (vertical) step(t&1, 1, 0); else step(t&1, 0, 0);
    }
    return pixels();
}
