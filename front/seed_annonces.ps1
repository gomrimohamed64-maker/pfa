$baseUrl = "http://localhost:8081/api"
$assetsDir = "d:\pfa\front\src\assets\img\seed"
$imgBaseUrl = "http://localhost:4200/assets/img/seed" # Assuming angular serves assets here, but usually it's relative path in DB
$relativePath = "assets/img/seed"

# Ensure assets dir exists
if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
    Write-Host "Created directory: $assetsDir"
}

# Image Data
$images = @(
    @{ url = "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=500"; name = "keys.jpg"; type = "PERDU"; nom = "Clés de voiture"; desc = "J'ai perdu un trousseau de clés avec un porte-clés Tour Eiffel." },
    @{ url = "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500"; name = "wallet.jpg"; type = "PERDU"; nom = "Portefeuille cuir"; desc = "Perdu portefeuille marron avec papiers importants au centre ville." },
    @{ url = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500"; name = "cat.jpg"; type = "PERDU"; nom = "Chat 'Mimi'"; desc = "Perdu mon chat Mimi, tigré, très affectueux. Quartier Jardins." },
    @{ url = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"; name = "phone.jpg"; type = "PERDU"; nom = "iPhone 12"; desc = "Oublié mon iPhone sur un banc au parc. Coque rouge." },
    @{ url = "https://images.unsplash.com/photo-1577803645773-f96470509666?w=500"; name = "glasses.jpg"; type = "PERDU"; nom = "Lunettes de vue"; desc = "Perdu lunettes rondes, monture dorée. Merci de me contacter." },
    @{ url = "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500"; name = "dog.jpg"; type = "TROUVÉ"; nom = "Chien Labrador"; desc = "Trouvé chien type Labrador, semble perdu, pas de collier." },
    @{ url = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"; name = "backpack.jpg"; type = "TROUVÉ"; nom = "Sac à dos"; desc = "Trouvé sac à dos noir oublié dans le bus ligne 4." },
    @{ url = "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500"; name = "umbrella.jpg"; type = "TROUVÉ"; nom = "Parapluie bleu"; desc = "Trouvé parapluie bleu marine au café des Délices." },
    @{ url = "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500"; name = "watch.jpg"; type = "TROUVÉ"; nom = "Montre connectée"; desc = "Trouvé montre connectée bracelet blanc près de la plage." },
    @{ url = "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500"; name = "card.jpg"; type = "TROUVÉ"; nom = "Carte d'identité"; desc = "Trouvé CIN au nom de Ahmed ... veuillez me contacter." }
)

# Download Images
Write-Host "Downloading images..."
foreach ($img in $images) {
    $dest = Join-Path $assetsDir $img.name
    if (-not (Test-Path $dest)) {
        try {
            Invoke-WebRequest -Uri $img.url -OutFile $dest
            Write-Host "Downloaded $($img.name)"
        } catch {
            Write-Host "Failed to download $($img.name): $_"
        }
    } else {
        Write-Host "Image $($img.name) already exists."
    }
}

# Get or Create User
$adherantId = 1 # Fallback
# Try to login or get user. For simplicity, let's assume specific ID or create one.
# Since we don't have a direct "get all adherants" easily reachable without auth usually, 
# let's try to register a seed user to be sure.
$seedUser = @{
    nom = "Seed"
    prenom = "User"
    email = "seed.user@gmail.com"
    mdp = "password123"
    telephone = "00000000"
    adresse = "Tunis"
} | ConvertTo-Json

try {
    # Attempt register
    $regResponse = Invoke-RestMethod -Uri "$baseUrl/Adherant" -Method Post -Body $seedUser -ContentType "application/json"
    $adherantId = $regResponse.id
    Write-Host "Registered Seed User with ID: $adherantId"
} catch {
    Write-Host "User might already exist or error: $_"
    # If reg fails (e.g. email exists), we need to login to get ID. 
    # Or just assume ID 1 if we're feeling lucky, but let's try login.
    try {
         $loginData = @{ email = "seed.user@gmail.com"; mdp = "password123" } | ConvertTo-Json
         $loginRes = Invoke-RestMethod -Uri "$baseUrl/Adherant/login" -Method Post -Body $loginData -ContentType "application/json"
         $adherantId = $loginRes.id # Check response structure for ID. Usually it returns token or user obj.
         if (-not $adherantId -and $loginRes.user.id) { $adherantId = $loginRes.user.id }
         Write-Host "Logged in Seed User with ID: $adherantId"
    } catch {
         Write-Host "Login failed too. Using fallback ID: 1"
         $adherantId = 1
    }
}

# Post Annonces
$createdAnnonceIds = @()
$today = Get-Date -Format "yyyy-MM-dd"

foreach ($item in $images) {
    $prefix = if ($item.type -eq "PERDU") { "[PERDU] " } else { "[TROUVÉ] " }
    $title = $prefix + $item.nom
    $imgPath = "$relativePath/$($item.name)"

    $payload = @{
        nom = $title
        description = $item.desc
        lieu = "Tunis"
        date = $today
        image = $imgPath
    } | ConvertTo-Json

    try {
        $res = Invoke-RestMethod -Uri "$baseUrl/Annonces/adherant/$adherantId" -Method Post -Body $payload -ContentType "application/json"
        Write-Host "Created Annonce: $title (ID: $($res.id))"
        $createdAnnonceIds += $res.id
    } catch {
        Write-Host "Failed to create annonce $title : $_"
    }
}

# Post Comments
# Add 5 comments to random annonces from the created list
if ($createdAnnonceIds.Count -gt 0) {
    for ($i=1; $i -le 5; $i++) {
        $randomId = $createdAnnonceIds | Get-Random
        $commentPayload = @{
            comment = "Ceci est un commentaire automatique $i. Est-ce toujours disponible ?"
        } | ConvertTo-Json

        try {
            # Note: Endpoint might need checking. CrudService says: /Commentaire/adherent/{adherentId}/annonces/{annoncesId}
            # Using same adherant for simplicity
            Invoke-RestMethod -Uri "$baseUrl/Commentaire/adherent/$adherantId/annonces/$randomId" -Method Post -Body $commentPayload -ContentType "application/json"
             Write-Host "Added comment $i to Annonce ID $randomId"
        } catch {
             Write-Host "Failed to add comment $i : $_"
        }
    }
}
