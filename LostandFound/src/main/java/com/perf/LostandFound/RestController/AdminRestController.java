package com.perf.LostandFound.RestController;

import com.perf.LostandFound.Entite.Admin;
import com.perf.LostandFound.Repository.AdminRepository;
import com.perf.LostandFound.service.AdminService;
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
@RequestMapping(value = "/Admin")
@CrossOrigin("*")
public class AdminRestController {
    @Autowired
    AdminService adminService;
    BCryptPasswordEncoder bCryptPasswordEncoder=new BCryptPasswordEncoder();
    @Autowired
    AdminRepository adminRepository;
    @RequestMapping(method = RequestMethod.POST)
    ResponseEntity<?> ajouterAdmin(@RequestBody Admin admin){
        HashMap<String,Object> resultat=new HashMap<>();
        if (adminRepository.existsByEmail(admin.getEmail())) {
            resultat.put("message", "email existe deja!!");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(resultat);

        }else{
           admin.setMdp(this.bCryptPasswordEncoder.encode(admin.getMdp()));
           Admin user=adminRepository.save(admin);
           return ResponseEntity.status(HttpStatus.CREATED).body(user);

        } }
    @RequestMapping(method = RequestMethod.GET)
    public List<Admin> afficherAdmin(){
        return adminService.afficherAdmin();
    }


    @RequestMapping(method = RequestMethod.DELETE,value = "/{id}")
    public void supprimeAdmin(@PathVariable("id") Long id) {
        adminService.supprimerAdmin(id);
    }

    @RequestMapping(method = RequestMethod.GET,value = "/{id}")
    public Optional<Admin> afficheAdminById(@PathVariable("id") Long id)
    {
        return adminService.afficherAdminById(id);
    }

    @RequestMapping(method = RequestMethod.PUT, value = "/{id}")
    public Admin modifierAdmin(@RequestBody Admin admin, @PathVariable("id") Long id) {
        admin.setMdp(this.bCryptPasswordEncoder.encode(admin.getMdp()));
        Admin user=adminRepository.save(admin);
        Admin saveduser= adminService.modifierAdmin(admin);
        return saveduser;

    }




    @PostMapping("/login")
    public ResponseEntity<Map<String,Object>>loginAdmine(@RequestBody Admin admin){
        HashMap<String,Object> Reponce=new HashMap<>();
        Admin userForm =adminRepository.findAdminByEmail(admin.getEmail());
        if (userForm==null){
            Reponce.put("give me message","remplire votre champs");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Reponce);

        }
        else {
            boolean compare = this.bCryptPasswordEncoder.matches(admin.getMdp(), userForm.getMdp());
            if (!compare){
                Reponce.put("give me message","mots de passe incorecte");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Reponce);

            }else{
                String token= Jwts.builder()
                        .claim("data", userForm)
                        .signWith(SignatureAlgorithm.HS256, "SECRET")
                        .compact();
                Reponce.put("token", token);
                Reponce.put("role", userForm.getRole());
                return ResponseEntity.status(HttpStatus.OK).body(Reponce);
            }
        }

    }


}
