package com.perf.LostandFound.RestController;

import com.perf.LostandFound.Entite.Adherant;
import com.perf.LostandFound.Repository.AdherantRepository;
import com.perf.LostandFound.service.AdherantService;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/Adherant")
@CrossOrigin("*")
public class AdherantRestController {
    @Autowired
    AdherantService adherantService;
    @Autowired
    AdherantRepository adherantRepository;
    BCryptPasswordEncoder bCryptPasswordEncoder = new BCryptPasswordEncoder();
    @RequestMapping(method = RequestMethod.POST)
    ResponseEntity<?> ajouterAdherant(@RequestBody Adherant adherant) {
        HashMap<String, Object> resultat = new HashMap<>();
        if (adherantRepository.existsByEmail(adherant.getEmail())) {
            resultat.put("message", "email existe deja!!");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(resultat);
        } else {
            adherant.setMdp(bCryptPasswordEncoder.encode(adherant.getMdp()));
            Adherant user = adherantRepository.save(adherant);
            return ResponseEntity.status(HttpStatus.CREATED).body(user);
        }
    }
    @RequestMapping(method = RequestMethod.GET)
    public List<Adherant> afficherAdherant() {
        return adherantService.afficherAdherant();
    }
    @RequestMapping(method = RequestMethod.GET, value = "/{id}")
    public Optional<Adherant> afficherAdherantById(@PathVariable("id") Long id) {
        return adherantService.afficherAdherantById(id);
    }
    @RequestMapping(method = RequestMethod.DELETE, value = "/{id}")
    public void supprimerAdherant(@PathVariable("id") Long id) {
        adherantService.supprimerAdherant(id);
    }
    @RequestMapping(method = RequestMethod.PUT, value = "/{id}")
    public ResponseEntity<Adherant> modifierAdherant(@RequestBody Adherant adherant, @PathVariable("id") Long id) {
        Optional<Adherant> optionalUser = adherantRepository.findById(id);
        if (optionalUser.isPresent()) {
            Adherant existingUser = optionalUser.get();
            
            existingUser.setNom(adherant.getNom());
            existingUser.setPrenom(adherant.getPrenom());
            existingUser.setEmail(adherant.getEmail());
            existingUser.setTelephone(adherant.getTelephone());
            existingUser.setAdresse(adherant.getAdresse());
            
            // Update image if provided
            if (adherant.getImage() != null) {
                existingUser.setImage(adherant.getImage());
            }

            // Update password only if provided and not empty
            if (adherant.getMdp() != null && !adherant.getMdp().isEmpty()) {
                existingUser.setMdp(bCryptPasswordEncoder.encode(adherant.getMdp()));
            }
            
            Adherant savedUser = adherantRepository.save(existingUser);
            return ResponseEntity.ok(savedUser);
        } else {
             return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginAdherant(@RequestBody Adherant adherant) {
        HashMap<String, Object> response = new HashMap<>();
        Adherant userForm = adherantRepository.findAdherantByEmail(adherant.getEmail());
        if (userForm == null) {
            response.put("give me message", "remplire votre champs");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        } else {
            boolean compare = bCryptPasswordEncoder.matches(adherant.getMdp(), userForm.getMdp());
            if (!compare) {
                response.put("give me message", "mots de passe incorecte");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
            } else {
                Adherant safeUser = new Adherant();
                safeUser.setId(userForm.getId());
                safeUser.setNom(userForm.getNom());
                safeUser.setPrenom(userForm.getPrenom());
                safeUser.setEmail(userForm.getEmail());
                // Do not include image or password in token

                String token = Jwts.builder()
                        .claim("data", safeUser)
                        .signWith(SignatureAlgorithm.HS256, "SECRET")
                        .compact();
                response.put("token", token);
                response.put("nom", userForm.getNom());
                response.put("email", userForm.getEmail());
                return ResponseEntity.status(HttpStatus.OK).body(response);
            }
        }
    }
}
