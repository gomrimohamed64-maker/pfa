package com.perf.LostandFound.RestController;

import com.perf.LostandFound.Entite.Admin;
import com.perf.LostandFound.Entite.Annonces;
import com.perf.LostandFound.Entite.Contact;
import com.perf.LostandFound.service.AnnoncesService;
import com.perf.LostandFound.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
@RestController
@RequestMapping("/Annonces") // hadha bach yitzad lil url
@CrossOrigin("*") //faha les por ili yit3amal m3ahom o 7atina * bach nit3amlo m3a les port lkol kima admin o clien 4200 o 8080
public class AnnoncesRestController {
    @Autowired //ta3mil instance direct fil controlle ma8ir mata3mil new
    AnnoncesService annoncesService;
    @PostMapping("/adherant/{adherantId}")
    public ResponseEntity<Annonces> createBesoin(
            @RequestBody Annonces annonces,
            @PathVariable Long adherantId

            ) {
        Annonces created = annoncesService.ajouterAnnonce(annonces,adherantId);
        return ResponseEntity.ok(created);
    }
    @RequestMapping(method = RequestMethod.GET)
    public List<Annonces> afficherToutes(){ //list t7ot faha barcha annonces o optional wa7da barka
        return annoncesService.afficherToutes();
    }
    @RequestMapping(method = RequestMethod.GET,value = "/{id}")
    public Optional<Annonces> afficherAnnoncesById(@PathVariable("id") Long id) //path varibale fil url bach n7ot varibel kima id
    {
        return annoncesService.afficherAnnoncesById(id);
    }
    @GetMapping("/get-id/{id}")
    public Annonces getById(@PathVariable Long id)
    {
        return annoncesService.getById(id);
    }
    @RequestMapping(method = RequestMethod.DELETE,value = "/{id}")
    public void supprimeAdmin(@PathVariable("id") Long id) {
        annoncesService.supprimerAnnonces(id);
    }
}
