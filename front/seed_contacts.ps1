$url = "http://localhost:8081/api/Contact"

for ($i=1; $i -le 7; $i++) {
    $body = @{
        nom = "TestUser$i"
        email = "testuser$i@gmail.com"
        telephone = "5000000$i"
        sujet = "Sujet Test $i"
        msg = "Ceci est un message de test automatique numero $i pour l'admin."
    } | ConvertTo-Json

    try {
        $response = Invoke-RestMethod -Uri $url -Method Post -Body $body -ContentType "application/json"
        Write-Host "Successfully sent contact $i"
    } catch {
        Write-Host "Failed to send contact $i. Error: $_"
        Write-Host "Ensure the backend is running at $url"
    }
}
