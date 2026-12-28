$url = "http://localhost:8081/api/Contact"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$contacts = @(
    @{
        nom = "Anas Ben Salah"
        email = "anas@gmail.com"
        telephone = "55123456"
        sujet = "Clés de voiture perdues"
        msg = "Bonjour, j'ai perdu mes clés de voiture (marque Peugeot) près du centre-ville hier soir. Merci de me contacter si vous les trouvez."
    },
    @{
        nom = "Ons Jabeur"
        email = "ons@gmail.com"
        telephone = "22987654"
        sujet = "Chat noir trouvé"
        msg = "J'ai trouvé un petit chat noir avec un collier rouge dans le quartier Ennasr. Il semble perdu et affamé."
    },
    @{
        nom = "Salwa Drissi"
        email = "salwa@gmail.com"
        telephone = "98765432"
        sujet = "Portefeuille oublié"
        msg = "J'ai oublié mon portefeuille dans le bus 20 ce matin. Il contient ma CIN et des cartes bancaires au nom de Salwa Drissi."
    },
    @{
        nom = "Sofien Ammar"
        email = "sofien@gmail.com"
        telephone = "50555555"
        sujet = "iPhone 13 Found"
        msg = "I found an iPhone 13 near the university campus. It is locked. Please call this number if it belongs to you."
    },
    @{
        nom = "Ons Trabelsi"
        email = "ons.tr@gmail.com"
        telephone = "20101010"
        sujet = "Question sur une annonce"
        msg = "Bonjour, est-ce que l'annonce concernant le sac à dos bleu est toujours d'actualité ? Je pense que c'est le mien."
    },
    @{
        nom = "Mohamed Ali"
        email = "mohamed.ali@gmail.com"
        telephone = "52333444"
        sujet = "Lunettes de vue"
        msg = "Perdu lunettes de vue Rayban dans un étui noir. Récompense offertepour celui qui les retrouve."
    },
    @{
        nom = "Fatma Karray"
        email = "fatma.k@gmail.com"
        telephone = "99888777"
        sujet = "Trouvé carte bancaire"
        msg = "J'ai trouvé une carte bancaire au nom de 'Sami Tounsi' devant la poste. Je l'ai déposée au guichet."
    }
)

foreach ($contact in $contacts) {
    try {
        $body = $contact | ConvertTo-Json
        $response = Invoke-RestMethod -Uri $url -Method Post -Body $body -ContentType "application/json" -ErrorAction Stop
        Write-Host "Success: Sent contact from $($contact.email)" -ForegroundColor Green
    } catch {
        Write-Host "Error sending contact from $($contact.email): $_" -ForegroundColor Red
    }
    Start-Sleep -Milliseconds 200
}
