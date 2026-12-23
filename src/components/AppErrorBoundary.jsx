import React from 'react'

export class AppErrorBoundary extends React.Component{
 constructor(props){super(props);this.state={failed:false}}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error){console.error('kızıl.dev render error:',error);this.setState({errorMessage:error?.message||'Bilinmeyen render hatası'})}
 render(){
  if(this.state.failed)return <main className="app-error" role="alert"><span className="eyebrow"><i/> KIZIL.DEV / PORTAL</span><h1>Bu ekran yüklenemedi.</h1><p>Sayfa oluşturulurken beklenmeyen bir hata oluştu. Yenileyerek tekrar deneyebilir veya ana sayfaya dönebilirsiniz.</p><details><summary>Teknik hata ayrıntısı</summary><code>{this.state.errorMessage||'Hata ayrıntısı alınamadı.'}</code></details><button type="button" onClick={()=>window.location.reload()}>Sayfayı yenile</button><a href="/">Ana sayfaya dön</a></main>
  return this.props.children
 }
}
