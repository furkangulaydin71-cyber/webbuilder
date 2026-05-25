Dim objShell, objFSO, startupPath, vbsPath, projePath

Set objShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

' Proje klasörü (bu dosyanın bulunduğu yer)
projePath = objFSO.GetParentFolderName(WScript.ScriptFullName)

' Windows Başlangıç klasörü
startupPath = objShell.SpecialFolders("Startup")

' Başlangıca eklenecek VBS içeriği
vbsPath = startupPath & "\WebBuilder_Sunucu.vbs"

Dim vbsContent
vbsContent = "Dim objShell" & vbCrLf
vbsContent = vbsContent & "Set objShell = CreateObject(""WScript.Shell"")" & vbCrLf
vbsContent = vbsContent & "objShell.CurrentDirectory = """ & projePath & """" & vbCrLf
vbsContent = vbsContent & "objShell.Run ""cmd /c cd /d " & projePath & " && set SMTP_HOST=smtp.gmail.com&& set SMTP_PORT=587&& set SMTP_USER=hilalgulaydin@gmail.com&& set SMTP_PASS=fxognxpvvwfdoelo&& set SMTP_FROM=hilalgulaydin@gmail.com&& set DEV_SHOW_CODE_IN_API=0&& python server.py"", 0, False" & vbCrLf

' Dosyayı başlangıç klasörüne yaz
Dim objFile
Set objFile = objFSO.CreateTextFile(vbsPath, True)
objFile.Write vbsContent
objFile.Close

MsgBox "✅ Kurulum tamam!" & vbCrLf & vbCrLf & "Artık bilgisayar her açıldığında sunucu otomatik başlayacak." & vbCrLf & "Şimdi bilgisayarı yeniden başlatın, sonra direkt linke gidin:", 64, "WebBuilder"
