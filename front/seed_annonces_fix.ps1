$baseUrl = "http://localhost:8081/api"
$relativePath = "assets/img/seed"
$adherantId = 27 # From previous run
$today = Get-Date -Format "yyyy-MM-dd"

# Remaining "Found" items, using [TROUVE] without accent to avoid encoding issues
$images = @(
    @{ name = "dog.jpg"; type = "TROUVE"; nom = "Chien Labrador"; desc = "Trouvé chien type Labrador, semble perdu, pas de collier." },
    @{ name = "backpack.jpg"; type = "TROUVE"; nom = "Sac à dos"; desc = "Trouvé sac à dos noir oublié dans le bus ligne 4." },
    @{ name = "umbrella.jpg"; type = "TROUVE"; nom = "Parapluie bleu"; desc = "Trouvé parapluie bleu marine au café des Délices." },
    @{ name = "watch.jpg"; type = "TROUVE"; nom = "Montre connectée"; desc = "Trouvé montre connectée bracelet blanc près de la plage." },
    @{ name = "card.jpg"; type = "TROUVE"; nom = "Carte d'identité"; desc = "Trouvé CIN au nom de Ahmed ... veuillez me contacter." }
)

$createdIds = @()

foreach ($item in $images) {
    $title = "[TROUVE] " + $item.nom
    $imgPath = "$relativePath/$($item.name)"

    $payload = @{
        nom = $title
        description = $item.desc
        lieu = "Tunis"
        date = $today
        image = $imgPath
    } | ConvertTo-Json

    try {
        $res = Invoke-RestMethod -Uri "$baseUrl/Annonces/adherant/$adherantId" -Method Post -Body $payload -ContentType "application/json; charset=utf-8"
        Write-Host "Created Annonce: $title (ID: $($res.id))"
        $createdIds += $res.id
    } catch {
        Write-Host "Failed to create annonce $title : $_"
    }
}

# Add some comments to these new ones too
if ($createdIds.Count -gt 0) {
    for ($i=1; $i -le 3; $i++) {
        $randomId = $createdIds | Get-Random
        $commentPayload = @{
            comment = "Merci d'avoir posté ça ! (Commentaire test $i)"
        } | ConvertTo-Json

        try {
            Invoke-RestMethod -Uri "$baseUrl/Commentaire/adherent/$adherantId/annonces/$randomId" -Method Post -Body $commentPayload -ContentType "application/json"
             Write-Host "Added comment to Annonce ID $randomId"
        } catch {
             Write-Host "Failed to add comment : $_"
        }
    }
}
