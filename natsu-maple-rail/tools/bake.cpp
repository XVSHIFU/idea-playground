// Vertex irradiance bake, Embree 4. Run locally when rebuilding the car.
#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;
using P=void*;
extern "C" {
 P rtcNewDevice(const char*); P rtcNewScene(P); P rtcNewGeometry(P,int);
 void rtcSetSharedGeometryBuffer(P,int,int,int,P,size_t,size_t,size_t);
 void rtcCommitGeometry(P); unsigned rtcAttachGeometry(P,P); void rtcCommitScene(P);
 void rtcOccluded1(P,P,P);
}
struct V{float x,y,z; V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator*(float k)const{return{x*k,y*k,z*k};}
 V cross(V b)const{return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 V norm()const{return *this*(1.f/sqrtf(x*x+y*y+z*z+1e-18f));}};
struct alignas(16) Ray{V o;float near;V d;float time,far;unsigned mask,id,flags;};
int main(){
 int n,m;fread(&n,4,1,stdin);fread(&m,4,1,stdin);
 vector<V>p(n),ns(n);vector<int>ii(m);vector<float>out(n);
 fread(p.data(),12,n,stdin);fread(ns.data(),12,n,stdin);fread(ii.data(),4,m,stdin);
 P dev=rtcNewDevice(nullptr),scene=rtcNewScene(dev),g=rtcNewGeometry(dev,0);
 rtcSetSharedGeometryBuffer(g,1,0,0x9003,p.data(),0,12,n);
 rtcSetSharedGeometryBuffer(g,0,0,0x5003,ii.data(),0,12,m/3);
 rtcCommitGeometry(g);rtcAttachGeometry(scene,g);rtcCommitScene(scene);
 constexpr int N=96;
 #pragma omp parallel for schedule(dynamic,256)
 for(int k=0;k<n;k++){
 V v=ns[k],x=v.cross(abs(v.z)<.93f?V{0,0,1}:V{1,0,0}).norm(),y=v.cross(x);
 float light=0;
 for(int j=0;j<N;j++){
 float a=(j+.5f)/N,t=j*2.3999632f+1.875f;
 V dir=v*sqrtf(1-a)+(x*cosf(t)+y*sinf(t))*sqrtf(a);
 Ray r={p[k]+v*.002f,0.0003f,dir,0,9,~0u,0,0};
 rtcOccluded1(scene,&r,nullptr);
 if(r.far>0)light+=1.8f+.83f*dir.y;
 else {r.far=.32f;rtcOccluded1(scene,&r,nullptr);if(r.far>0)light+=.31f;else{r.far=.055f;rtcOccluded1(scene,&r,nullptr);if(r.far>0)light+=.155f;}}
 }
 out[k]=.075f+.946f*light/N;
 }
 fwrite(out.data(),4,n,stdout);
}
