package dev.tickbook.quant;
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import org.json.JSONArray;

public final class Main extends Activity {
    private static final String HOST="appassets.androidplatform.net";
    private static final String BASE="https://"+HOST+"/";
    private WebView view;
    private String export;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xff102e2a);
        view=new WebView(this);
        setContentView(view);
        WebSettings s=view.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        view.setWebViewClient(new WebViewClient(){
            public boolean shouldOverrideUrlLoading(WebView web,WebResourceRequest req){
                Uri uri=req.getUrl();
                if (HOST.equals(uri.getHost()) && "https".equals(uri.getScheme())) return false;
                if(req.isForMainFrame() && "https".equals(uri.getScheme())) {
                    try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}
                    catch(Exception e){notice("No browser available");}
                }
                return true;
            }
            public WebResourceResponse shouldInterceptRequest(WebView web,WebResourceRequest req){
                Uri uri=req.getUrl();
                if(!HOST.equals(uri.getHost())) return null;
                String path=uri.getPath();
                if(path!=null && path.matches("/[a-z]+\\.(html|css|js|svg|webmanifest)")){
                    String mime=path.endsWith(".js")?"application/javascript":
                        path.endsWith(".css")?"text/css":path.endsWith(".svg")?"image/svg+xml":
                        path.endsWith(".html")?"text/html":"application/manifest+json";
                    try{return new WebResourceResponse(mime,"UTF-8",getAssets().open(path.substring(1)));}
                    catch(IOException ignored){}
                }
                return new WebResourceResponse("text/plain","UTF-8",null);
            }
        });
        view.setWebChromeClient(new WebChromeClient(){
            public boolean onJsPrompt(WebView w,String url,String msg,String value,JsPromptResult result){
                if(!(BASE+"index.html").equals(url)||!"tickbook-export".equals(msg))return false;
                try{
                    JSONArray pair=new JSONArray(value);
                    String name=pair.getString(0);
                    if(!name.matches("tickbook-[a-z0-9-]+\\.(ipynb|json|cpp)"))throw new IOException();
                    export=pair.getString(1);
                    Intent save=new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    save.addCategory(Intent.CATEGORY_OPENABLE);
                    save.setType("application/octet-stream");
                    save.putExtra(Intent.EXTRA_TITLE,name);
                    startActivityForResult(save,1);
                }catch(Exception e){notice("Unable to start export");}
                result.cancel();
                return true;
            }
        });
        view.loadUrl(BASE+"index.html");
    }
    private void notice(String s){Toast.makeText(this,s,Toast.LENGTH_SHORT).show();}
    @Override protected void onActivityResult(int req,int code,Intent data){
        super.onActivityResult(req,code,data);
        if(req==1 && code==RESULT_OK && export!=null && data!=null && data.getData()!=null){
            try(OutputStream out=getContentResolver().openOutputStream(data.getData())){
                out.write(export.getBytes("UTF-8"));
                notice("Saved");
            }catch(Exception e){notice("Unable to save");}
        }
        export=null;
    }
    @Override public void onBackPressed(){
        view.evaluateJavascript("(function(){let m=document.querySelector('dialog[open]');if(m){m.close();return true} if(document.querySelector('.coding')){tab('learn');return true}return false})()",
            new ValueCallback<String>(){public void onReceiveValue(String v){if(!"true".equals(v))finish();}});
    }
    @Override public void onDestroy(){view.destroy();super.onDestroy();}
}
