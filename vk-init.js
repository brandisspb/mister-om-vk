// VKWebAppInit: native bridge or parent iframe transport.
(()=>{const msg={handler:'VKWebAppInit',params:{}};try{if(window.AndroidBridge?.VKWebAppInit)window.AndroidBridge.VKWebAppInit('{}');else if(window.webkit?.messageHandlers?.VKWebAppInit)window.webkit.messageHandlers.VKWebAppInit.postMessage({});else if(parent!==window)parent.postMessage(msg,'*');}catch(e){console.warn('VK init',e);}})();
