package studio.cavii.mathema;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Build;
import android.webkit.*;
import android.view.*;
import android.widget.FrameLayout;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

/** Offline shell. Only bundled resources are served; no network permission is requested. */
public class MainActivity extends Activity {
 private WebView web;
 private android.speech.tts.TextToSpeech tts;
 private boolean speechReady=false;
 private ValueCallback<Uri[]> fileCallback;
 private String pendingBackup;
 private static final String HOST="appassets.androidplatform.net";
 private static final int OPEN_FILE=110, SAVE_FILE=111;
 @Override public void onCreate(Bundle state){
  super.onCreate(state);
  tts=new android.speech.tts.TextToSpeech(this,status->{if(status==android.speech.tts.TextToSpeech.SUCCESS){int result=tts.setLanguage(new Locale("es","MX"));speechReady=result>=0;tts.setSpeechRate(0.87f);}});
  FrameLayout root=new FrameLayout(this);
  root.setBackgroundColor(Color.rgb(243,246,251));
  if(Build.VERSION.SDK_INT>=30){
   getWindow().setDecorFitsSystemWindows(false);
   root.setOnApplyWindowInsetsListener((v,insets)->{
    android.graphics.Insets s=insets.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.ime());
    v.setPadding(s.left,s.top,s.right,s.bottom);return insets;
   });
  }
  web=new WebView(this);
  root.addView(web,new FrameLayout.LayoutParams(-1,-1));setContentView(root);
  WebSettings config=web.getSettings();
  config.setJavaScriptEnabled(true);config.setDomStorageEnabled(true);
  config.setAllowFileAccess(false);config.setAllowContentAccess(true); // Selected JSON backup from Android's document picker.
  config.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
  config.setMediaPlaybackRequiresUserGesture(true);
  web.setBackgroundColor(Color.rgb(243,246,251));
  web.addJavascriptInterface(new LocalBridge(),"AndroidBridge");
  web.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest request){
    Uri uri=request.getUrl();
    if(!"https".equals(uri.getScheme())||!HOST.equals(uri.getHost())||!"GET".equals(request.getMethod()))return blocked();
    String path=uri.getPath();if(path==null||path.contains(".."))return blocked();
    if(path.equals("/"))path="/index.html";
    try{
     String mime=path.endsWith(".js")?"application/javascript":path.endsWith(".css")?"text/css":path.endsWith(".html")?"text/html":path.endsWith(".svg")?"image/svg+xml":path.endsWith(".json")?"application/json":path.endsWith(".png")?"image/png":"application/octet-stream";
     Map<String,String> headers=new HashMap<>();
     headers.put("Cache-Control","no-cache");
     headers.put("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'");
     return new WebResourceResponse(mime,"UTF-8",200,"OK",headers,getAssets().open(path.substring(1)));
    }catch(IOException e){return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
   }
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return !HOST.equals(r.getUrl().getHost())||!"https".equals(r.getUrl().getScheme());}
  });
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params){
    if(fileCallback!=null)fileCallback.onReceiveValue(null);fileCallback=callback;
    Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT);i.addCategory(Intent.CATEGORY_OPENABLE);i.setType("application/json");
    try{startActivityForResult(i,OPEN_FILE);}catch(Exception ex){fileCallback.onReceiveValue(null);fileCallback=null;}
    return true;
   }
  });
  web.loadUrl("https://"+HOST+"/index.html");
 }
 private WebResourceResponse blocked(){return new WebResourceResponse("text/plain","UTF-8",403,"Forbidden",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
 public class LocalBridge{
  @JavascriptInterface public void speak(String text){if(text!=null&&text.length()<6000)runOnUiThread(()->{if(speechReady)tts.speak(text,android.speech.tts.TextToSpeech.QUEUE_FLUSH,null,"mathema-step");else web.evaluateJavascript("window.dispatchEvent(new CustomEvent(\"mathema-notice\",{detail:\"La voz en español no está disponible en este dispositivo.\"}))",null);});}
  @JavascriptInterface public void stopSpeaking(){runOnUiThread(()->{if(tts!=null)tts.stop();});}
  @JavascriptInterface public void exportBackup(String json){
   if(json==null||json.length()>20_000_000)return;
   runOnUiThread(()->{if(pendingBackup!=null)return;pendingBackup=json;Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT);i.addCategory(Intent.CATEGORY_OPENABLE);i.setType("application/json");i.putExtra(Intent.EXTRA_TITLE,"mathema-respaldo.json");try{startActivityForResult(i,SAVE_FILE);}catch(Exception e){pendingBackup=null;exportResult(false);}});
  }
  @JavascriptInterface public void closeApp(){runOnUiThread(()->finish());}
 }
 private void exportResult(boolean ok){web.evaluateJavascript("window.mathemaExportResult && window.mathemaExportResult("+ok+")",null);}
 @Override protected void onActivityResult(int request,int result,Intent data){
  super.onActivityResult(request,result,data);
  if(request==OPEN_FILE&&fileCallback!=null){Uri uri=result==RESULT_OK&&data!=null?data.getData():null;fileCallback.onReceiveValue(uri==null?null:new Uri[]{uri});fileCallback=null;}
  if(request==SAVE_FILE){boolean ok=false;try{if(result==RESULT_OK&&data!=null&&data.getData()!=null&&pendingBackup!=null){try(OutputStream out=getContentResolver().openOutputStream(data.getData(),"wt")){if(out!=null){out.write(pendingBackup.getBytes(StandardCharsets.UTF_8));ok=true;}}}}catch(Exception ignored){}pendingBackup=null;exportResult(ok);}
 }
 @Override public void onBackPressed(){web.evaluateJavascript("window.mathemaBack ? (window.mathemaBack(), true) : false",v->{if("false".equals(v))finish();});}
 @Override protected void onPause(){super.onPause();web.onPause();if(tts!=null)tts.stop();web.evaluateJavascript("window.mathemaPause && window.mathemaPause()",null);}
 @Override protected void onResume(){super.onResume();if(web!=null)web.onResume();}
 @Override protected void onDestroy(){if(fileCallback!=null)fileCallback.onReceiveValue(null);web.removeJavascriptInterface("AndroidBridge");web.destroy();if(tts!=null){tts.stop();tts.shutdown();}super.onDestroy();}
}
