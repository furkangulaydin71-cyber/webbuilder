Dim objShell, objFSO, projePath

Set objShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

' Bu dosyanın bulunduğu klasör = proje klasörü
projePath = objFSO.GetParentFolderName(WScript.ScriptFullName)

' Sunucu zaten açık mı kontrol et (hata verirse açık değil demektir)
Dim sunucuAcik
sunucuAcik = False

On Error Resume Next
Dim http
Set http = CreateObject("MSXML2.XMLHTTP")
http.Open "GET", "http://127.0.0.1:8080/login.html", False
http.Send
If http.Status = 200 Or http.Status = 404 Then
    sunucuAcik = True
End If
On Error GoTo 0

' Sunucu kapalıysa başlat
If Not sunucuAcik Then
    objShell.Run "cmd /c cd /d """ & projePath & """ && set SMTP_HOST=smtp.gmail.com&& set SMTP_PORT=587&& set SMTP_USER=hilalgulaydin@gmail.com&& set SMTP_PASS=fxognxpvvwfdoelo&& set SMTP_FROM=hilalgulaydin@gmail.com&& set DEV_SHOW_CODE_IN_API=0&& python server.py", 0, False
    ' Sunucunun açılması için bekle
    WScript.Sleep 2500
End If

' Tarayıcıda doğru linki aç
objShell.Run "http://127.0.0.1:8080/login.html"
