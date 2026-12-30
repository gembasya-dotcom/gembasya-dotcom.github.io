/* Agencia moszar — participación del público en su idioma. Sin backend:
   el texto se envía por WhatsApp/correo del propio usuario; la nota de voz
   se graba en su dispositivo para descargar/compartir y adjuntarla. */
(function(){
'use strict';
if(document.getElementById('am-participa-btns'))return;
var WA='528132091419',MAIL='aimoszar@gmail.com';
/* Rezup: pegar aquí la URL pública del collector (una sola vez; aplica a las 22 páginas). Vacío = botón oculto, sin duplicar. */
var REZUP_URL='';
var LANGS=[['es-MX','Español (México)'],['es','Español'],['en-US','English (US)'],['en-GB','English (UK)'],['pt-BR','Português (Brasil)'],['pt-PT','Português'],['fr-FR','Français'],['de-DE','Deutsch'],['it-IT','Italiano'],['ca-ES','Català'],['gl-ES','Galego'],['eu-ES','Euskara'],['nl-NL','Nederlands'],['pl-PL','Polski'],['ru-RU','Русский'],['uk-UA','Українська'],['tr-TR','Türkçe'],['ar-SA','العربية'],['he-IL','עברית'],['fa-IR','فارسی'],['ur-PK','اردو'],['hi-IN','हिन्दी'],['bn-IN','বাংলা'],['ta-IN','தமிழ்'],['te-IN','తెలుగు'],['mr-IN','मराठी'],['gu-IN','ગુજરાતી'],['pa-IN','ਪੰਜਾਬੀ'],['kn-IN','ಕನ್ನಡ'],['ml-IN','മലയാളം'],['th-TH','ไทย'],['vi-VN','Tiếng Việt'],['id-ID','Bahasa Indonesia'],['ms-MY','Bahasa Melayu'],['fil-PH','Filipino'],['zh-CN','中文（简体）'],['zh-TW','中文（繁體）'],['ja-JP','日本語'],['ko-KR','한국어'],['sv-SE','Svenska'],['da-DK','Dansk'],['nb-NO','Norsk'],['fi-FI','Suomi'],['cs-CZ','Čeština'],['sk-SK','Slovenčina'],['hu-HU','Magyar'],['ro-RO','Română'],['bg-BG','Български'],['hr-HR','Hrvatski'],['sr-RS','Српски'],['sl-SI','Slovenščina'],['el-GR','Ελληνικά'],['sw-KE','Kiswahili'],['ha-NG','Hausa'],['yo-NG','Yorùbá'],['ig-NG','Igbo'],['am-ET','አማርኛ'],['zu-ZA','isiZulu'],['xh-ZA','isiXhosa'],['af-ZA','Afrikaans'],['qu-PE','Runasimi / Quechua'],['gn-PY','Avañe’ẽ / Guaraní'],['ay-BO','Aymara'],['nah-MX','Nāhuatl'],['yua-MX','Maaya t’aan / Maya']];
var T={
 es:{voz:'🎙️ Voz',texto:'✍️ Texto',titulo:'Participa en tu idioma',intro:'Cuéntanos una noticia, opinión, denuncia o propuesta. Puedes dictar, grabar una nota de voz o escribir.',idioma:'Tu idioma',nombre:'Nombre o seudónimo (opcional)',lugar:'Ciudad y país (opcional)',msg:'Tu mensaje',dictar:'🎙️ Dictar',detener:'⏹ Detener',grabar:'● Grabar nota de voz',descargar:'⬇ Descargar audio',compartir:'Compartir audio',wa:'Enviar por WhatsApp',mail:'Enviar por correo',consent:'1) Autorizo a Agencia moszar a recibir y revisar mi información. (Necesario para enviar; no obliga a publicar.)',consentPub:'2) Autorizo publicar el contenido, si la agencia lo decide editorialmente. (Opcional: sin marcar, solo se recibe y revisa.)',identidad:'3) Identidad si se publica',idNombre:'Publicar mi nombre indicado',idSeudonimo:'Publicar solo mi seudónimo',idAnonimo:'Anónimo: omitir mi nombre',riesgo:'Si tu información puede ponerte en riesgo a ti o a terceros, no incluyas datos que identifiquen a personas vulnerables; puedes enviarla anónima y pedir contacto seguro. Un testimonio se corrobora antes de publicarse.',folioNota:'Folio de preparación: la participación se considera recibida solo cuando la agencia confirme la recepción con este folio.',priv:'Privacidad: esta página no sube tu audio ni tu texto a un servidor nuestro. El envío ocurre desde tu WhatsApp o correo; la nota de voz queda en tu dispositivo hasta que tú la compartas o adjuntes. No envíes contraseñas ni datos sensibles.',sinDictado:'Tu navegador no ofrece dictado aquí; puedes grabar nota de voz o escribir.',sinMicro:'No se pudo usar el micrófono. Revisa el permiso del navegador o escribe tu mensaje.',grabando:'Grabando… toca Detener al terminar.',listo:'Audio listo: descárgalo o compártelo y adjúntalo en WhatsApp/correo.',falta:'Escribe o dicta un mensaje y marca la autorización.',escuchando:'Escuchando… habla ahora.'},
 en:{voz:'🎙️ Voice',texto:'✍️ Text',titulo:'Take part in your language',intro:'Send us news, an opinion, a report or a proposal. Dictate, record a voice note, or write.',idioma:'Your language',nombre:'Name or nickname (optional)',lugar:'City and country (optional)',msg:'Your message',dictar:'🎙️ Dictate',detener:'⏹ Stop',grabar:'● Record voice note',descargar:'⬇ Download audio',compartir:'Share audio',wa:'Send by WhatsApp',mail:'Send by email',consent:'1) I authorize Agencia moszar to receive and review my information. (Required to send; does not require publication.)',consentPub:'2) I authorize publishing the content if the agency editorially decides so. (Optional.)',identidad:'3) Identity if published',idNombre:'Publish my given name',idSeudonimo:'Publish only my nickname',idAnonimo:'Anonymous: omit my name',riesgo:'If your information could put you or others at risk, do not include data identifying vulnerable people; you may send anonymously and ask for safe contact.',folioNota:'Preparation folio: received only when the agency confirms receipt with this folio.',priv:'Privacy: this page does not upload your audio or text to our server. Sending happens from your WhatsApp or email; the voice note stays on your device until you share or attach it. Do not send passwords or sensitive data.',sinDictado:'Your browser does not offer dictation here; record a voice note or write.',sinMicro:'Microphone unavailable. Check browser permission or write your message.',grabando:'Recording… tap Stop when done.',listo:'Audio ready: download or share it and attach it in WhatsApp/email.',falta:'Write or dictate a message and check authorization.',escuchando:'Listening… speak now.'},
 pt:{voz:'🎙️ Voz',texto:'✍️ Texto',titulo:'Participe no seu idioma',intro:'Envie uma notícia, opinião, denúncia ou proposta. Dite, grave um áudio ou escreva.',idioma:'Seu idioma',nombre:'Nome ou apelido (opcional)',lugar:'Cidade e país (opcional)',msg:'Sua mensagem',dictar:'🎙️ Ditar',detener:'⏹ Parar',grabar:'● Gravar áudio',descargar:'⬇ Baixar áudio',compartir:'Compartilhar áudio',wa:'Enviar por WhatsApp',mail:'Enviar por e-mail',consent:'Autorizo a Agencia moszar a revisar e, se decidir editorialmente, publicar minha participação com o nome indicado. Posso pedir omitir meu nome na mensagem.',priv:'Privacidade: esta página não envia seu áudio ou texto ao nosso servidor. O envio é pelo seu WhatsApp ou e-mail; o áudio fica no seu aparelho até você compartilhar. Não envie senhas nem dados sensíveis.',sinDictado:'Seu navegador não oferece ditado aqui; grave um áudio ou escreva.',sinMicro:'Microfone indisponível. Verifique a permissão ou escreva.',grabando:'Gravando… toque Parar ao terminar.',listo:'Áudio pronto: baixe ou compartilhe e anexe no WhatsApp/e-mail.',falta:'Escreva ou dite uma mensagem e marque a autorização.',escuchando:'Ouvindo… fale agora.'},
 fr:{voz:'🎙️ Voix',texto:'✍️ Texte',titulo:'Participez dans votre langue',intro:'Envoyez une information, un avis, un signalement ou une proposition. Dictez, enregistrez ou écrivez.',idioma:'Votre langue',nombre:'Nom ou pseudo (facultatif)',lugar:'Ville et pays (facultatif)',msg:'Votre message',dictar:'🎙️ Dicter',detener:'⏹ Arrêter',grabar:'● Enregistrer un vocal',descargar:'⬇ Télécharger l’audio',compartir:'Partager l’audio',wa:'Envoyer par WhatsApp',mail:'Envoyer par e-mail',consent:'J’autorise Agencia moszar à examiner et, si elle le décide, publier ma participation sous le nom indiqué. Je peux demander d’omettre mon nom dans le message.',priv:'Confidentialité : cette page n’envoie ni audio ni texte à notre serveur. L’envoi se fait depuis votre WhatsApp ou e-mail ; le vocal reste sur votre appareil jusqu’à votre partage. N’envoyez ni mots de passe ni données sensibles.',sinDictado:'Votre navigateur ne propose pas la dictée ici ; enregistrez ou écrivez.',sinMicro:'Micro indisponible. Vérifiez l’autorisation ou écrivez.',grabando:'Enregistrement… touchez Arrêter à la fin.',listo:'Audio prêt : téléchargez ou partagez-le, puis joignez-le.',falta:'Écrivez ou dictez un message et cochez l’autorisation.',escuchando:'Écoute… parlez maintenant.'}
};
function ui(lang){var k=(lang||'es').slice(0,2);var o={},b=T.es,t=T[k]||{};for(var key in b)o[key]=t[key]||b[key];return o;}
var detected=(navigator.language||'es-MX');
var current=LANGS.some(function(x){return x[0].toLowerCase()===detected.toLowerCase();})?detected:(LANGS.find(function(x){return x[0].slice(0,2)===detected.slice(0,2);})||LANGS[0])[0];
try{current=localStorage.getItem('am-idioma')||current;}catch(e){}
var btns=document.createElement('div');btns.id='am-participa-btns';btns.setAttribute('role','group');btns.setAttribute('aria-label','Participación Agencia moszar');
btns.innerHTML='<button type="button" id="am-btn-voz"></button><button type="button" id="am-btn-texto"></button>'+(REZUP_URL?'<button type="button" id="am-btn-rezup">🎙️ Rezup</button>':'');
var panel=document.createElement('section');panel.id='am-participa-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','false');panel.setAttribute('aria-labelledby','am-titulo');
panel.innerHTML='<button type="button" id="am-cerrar" aria-label="Cerrar">×</button><h2 id="am-titulo"></h2><p id="am-intro"></p>'+
'<label id="am-l-idioma" for="am-idioma"></label><select id="am-idioma"></select>'+
'<label id="am-l-nombre" for="am-nombre"></label><input id="am-nombre" type="text" autocomplete="name">'+
'<label id="am-l-lugar" for="am-lugar"></label><input id="am-lugar" type="text" autocomplete="address-level2">'+
'<label id="am-l-msg" for="am-msg"></label><textarea id="am-msg"></textarea>'+
'<div class="am-row"><button type="button" id="am-dictar"></button><button type="button" id="am-grabar" class="am-sec"></button></div>'+
'<audio id="am-audio" controls hidden></audio>'+
'<div class="am-row"><button type="button" id="am-descargar" class="am-sec" disabled></button><button type="button" id="am-compartir" class="am-sec" disabled></button></div>'+
'<p class="am-nota" id="am-priv"></p>'+
'<p class="am-nota" id="am-riesgo"></p>'+
'<label class="am-consent"><input type="checkbox" id="am-consent"><span id="am-consent-txt"></span></label>'+
'<label class="am-consent"><input type="checkbox" id="am-consent-pub"><span id="am-consent-pub-txt"></span></label>'+
'<label id="am-l-identidad" for="am-identidad"></label><select id="am-identidad"><option value="anonimo" id="am-id-anonimo"></option><option value="nombre" id="am-id-nombre"></option><option value="seudonimo" id="am-id-seudonimo"></option></select>'+
'<p class="am-nota"><strong id="am-folio"></strong><br><span id="am-folio-nota"></span></p>'+
'<p id="am-estado" role="status" aria-live="polite"></p>'+
'<div class="am-row"><a id="am-wa" class="am-wa" target="_blank" rel="noopener"></a><a id="am-mail"></a></div>';
document.body.appendChild(btns);document.body.appendChild(panel);
var $=function(id){return document.getElementById(id);};
var sel=$('am-idioma');
LANGS.forEach(function(x){var o=document.createElement('option');o.value=x[0];o.textContent=x[1]+' ('+x[0]+')';sel.appendChild(o);});
sel.value=current;
var FOLIO='AM-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();var rec=null,chunks=[],audioBlob=null,audioUrl=null,recog=null,dictando=false,grabando=false,stream=null;
function estado(s){$('am-estado').textContent=s||'';}
function textoEnvio(){var id=$('am-identidad').value;var nombre=id==='anonimo'?'(anónimo: omitir nombre)':($('am-nombre').value||'(no indicado)');return 'Agencia moszar — Participación pública\nFolio de preparación: '+FOLIO+' (recibida solo con confirmación de la agencia)\nIdioma: '+sel.options[sel.selectedIndex].text+'\nNombre/seudónimo: '+nombre+'\nCiudad/país: '+($('am-lugar').value||'(no indicado)')+'\nPágina: '+location.href+'\nConsentimiento 1 recibir/revisar: '+($('am-consent').checked?'Sí':'No')+'\nConsentimiento 2 publicar contenido: '+($('am-consent-pub').checked?'Sí':'No, solo recibir/revisar')+'\nConsentimiento 3 identidad: '+id+'\n\n'+$('am-msg').value.trim()+(audioBlob?'\n\n[Nota de voz grabada: la adjunto en este chat/correo.]':'');}
function refreshLinks(){var txt=encodeURIComponent(textoEnvio());$('am-wa').href='https://wa.me/'+WA+'?text='+txt;$('am-mail').href='mailto:'+MAIL+'?subject='+encodeURIComponent('Participación pública — Agencia moszar')+'&body='+txt;}
function validar(e){if(!$('am-consent').checked||(!$('am-msg').value.trim()&&!audioBlob)){e.preventDefault();estado(ui(sel.value).falta);return false;}refreshLinks();return true;}
function pintar(){var t=ui(sel.value);$('am-btn-voz').textContent=t.voz;$('am-btn-texto').textContent=t.texto;$('am-titulo').textContent=t.titulo;$('am-intro').textContent=t.intro;$('am-l-idioma').textContent=t.idioma;$('am-l-nombre').textContent=t.nombre;$('am-l-lugar').textContent=t.lugar;$('am-l-msg').textContent=t.msg;$('am-dictar').textContent=dictando?t.detener:t.dictar;$('am-grabar').textContent=grabando?t.detener:t.grabar;$('am-descargar').textContent=t.descargar;$('am-compartir').textContent=t.compartir;$('am-wa').textContent=t.wa;$('am-mail').textContent=t.mail;$('am-priv').textContent=t.priv;$('am-consent-txt').textContent=t.consent;$('am-consent-pub-txt').textContent=t.consentPub;$('am-l-identidad').textContent=t.identidad;$('am-id-nombre').textContent=t.idNombre;$('am-id-seudonimo').textContent=t.idSeudonimo;$('am-id-anonimo').textContent=t.idAnonimo;$('am-riesgo').textContent=t.riesgo;$('am-folio').textContent=FOLIO;$('am-folio-nota').textContent=t.folioNota;document.documentElement.lang=sel.value;refreshLinks();}
function abrir(modo){panel.hidden=false;pintar();(modo==='voz'?$('am-dictar'):$('am-msg')).focus();}
$('am-btn-voz').onclick=function(){abrir('voz');};
if(REZUP_URL&&$('am-btn-rezup'))$('am-btn-rezup').onclick=function(){try{var k='am-rezup-clicks';localStorage.setItem(k,String((+localStorage.getItem(k)||0)+1));}catch(e){}window.open(REZUP_URL+(REZUP_URL.indexOf('?')>=0?'&':'?')+'ref='+encodeURIComponent(location.pathname),'_blank','noopener');};
$('am-btn-texto').onclick=function(){abrir('texto');};
$('am-cerrar').onclick=function(){panel.hidden=true;$('am-btn-texto').focus();};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;}});
sel.onchange=function(){try{localStorage.setItem('am-idioma',sel.value);}catch(e){}pintar();};
['am-nombre','am-lugar','am-msg','am-consent','am-consent-pub','am-identidad'].forEach(function(id){$(id).addEventListener('input',refreshLinks);$(id).addEventListener('change',refreshLinks);});
$('am-wa').addEventListener('click',validar);$('am-mail').addEventListener('click',validar);
$('am-dictar').onclick=function(){
 var t=ui(sel.value),SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(dictando&&recog){recog.stop();return;}
 if(!SR){estado(t.sinDictado);return;}
 recog=new SR();recog.lang=sel.value;recog.interimResults=true;recog.continuous=true;
 var base=$('am-msg').value;
 recog.onresult=function(ev){var s='';for(var i=ev.resultIndex;i<ev.results.length;i++)s+=ev.results[i][0].transcript;$('am-msg').value=(base?base+' ':'')+s;refreshLinks();};
 recog.onerror=function(){estado(t.sinMicro);};
 recog.onend=function(){dictando=false;pintar();};
 try{recog.start();dictando=true;estado(t.escuchando);pintar();}catch(e){estado(t.sinMicro);}
};
$('am-grabar').onclick=async function(){
 var t=ui(sel.value);
 if(grabando&&rec){rec.stop();return;}
 if(!navigator.mediaDevices||!window.MediaRecorder){estado(t.sinMicro);return;}
 try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}catch(e){estado(t.sinMicro);return;}
 chunks=[];rec=new MediaRecorder(stream);
 rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data);};
 rec.onstop=function(){grabando=false;stream.getTracks().forEach(function(x){x.stop();});audioBlob=new Blob(chunks,{type:rec.mimeType||'audio/webm'});if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=URL.createObjectURL(audioBlob);var a=$('am-audio');a.src=audioUrl;a.hidden=false;$('am-descargar').disabled=false;$('am-compartir').disabled=false;estado(t.listo);pintar();};
 rec.start();grabando=true;estado(t.grabando);pintar();
};
function ext(){return audioBlob&&audioBlob.type.indexOf('mp4')>=0?'m4a':(audioBlob&&audioBlob.type.indexOf('ogg')>=0?'ogg':'webm');}
$('am-descargar').onclick=function(){if(!audioBlob)return;var a=document.createElement('a');a.href=audioUrl;a.download='participacion-agencia-moszar.'+ext();a.click();};
$('am-compartir').onclick=async function(){if(!audioBlob)return;var f=new File([audioBlob],'participacion-agencia-moszar.'+ext(),{type:audioBlob.type});try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'Participación Agencia moszar',text:textoEnvio()});else{$('am-descargar').click();estado(ui(sel.value).listo);}}catch(e){}};
pintar();
})();
