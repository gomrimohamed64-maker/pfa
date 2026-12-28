$baseUrl = "http://localhost:8081/api"
$assetsDir = "d:\pfa\front\src\assets\img\avatars"
$relativePath = "assets/img/avatars/avatar-1.jpg"
$adherantId = 27 # Known Seed User ID

# Ensure assets dir exists
if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
    Write-Host "Created directory: $assetsDir"
}

# Image Data
$images = @(
    @{ url = "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500"; name = "avatar-1.jpg" },
    @{ url = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500"; name = "avatar-2.jpg" },
    @{ url = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500"; name = "avatar-3.jpg" }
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

# Update Seed User
# We need to GET the user, update the image field, and PUT it back.
try {
    Write-Host "Fetching Seed User..."
    $user = Invoke-RestMethod -Uri "$baseUrl/Adherant/$adherantId" -Method Get
    
    if ($user) {
        $user.image = $relativePath
        # Usually PUT expects the full object
        $json = $user | ConvertTo-Json -Depth 10
        
        Write-Host "Updating Seed User image..."
        # Note: Assuming PUT endpoint is /Adherant/{id}
        Invoke-RestMethod -Uri "$baseUrl/Adherant/$adherantId" -Method Put -Body $json -ContentType "application/json"
        Write-Host "Successfully updated Seed User profile image."
    } else {
        Write-Host "User not found."
    }
} catch {
    Write-Host "Error updating user: $_"
}
