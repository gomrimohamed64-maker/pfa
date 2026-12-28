package com.perf.LostandFound.RestController;

import com.perf.LostandFound.Entite.Annonces;
import com.perf.LostandFound.Entite.Commentaire;
import com.perf.LostandFound.Repository.CommentaireRepository;
import com.perf.LostandFound.service.CommentaireService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(value="/Commentaire")
@CrossOrigin("*")
public class CommentaireRestController {
    @Autowired
    CommentaireRepository commentaireRepository;
    @Autowired
    CommentaireService commentaireService;

    @PostMapping("/adherent/{adherantId}/annonces/{annoncesId}")
    public ResponseEntity<Commentaire> createCommentaire(
            @PathVariable Long adherantId, @PathVariable Long annoncesId ,

            @RequestBody Commentaire commentaire
    ) {

        Commentaire created = commentaireService.ajoutercommentaire(adherantId,annoncesId,commentaire);
        return ResponseEntity.ok(created);
    }
    @GetMapping("get-top-3-by-annonce/{id}")
    public List<Commentaire> getTop3(@PathVariable Long id)
    {
        return commentaireService.ListTop3Commentaire(id);
    }
    @RequestMapping(method = RequestMethod.GET)
    public List<Commentaire> afficherToutes(){
        return commentaireService.afficherCommentaire();
    }
    @RequestMapping(method = RequestMethod.DELETE,value = "/{id}")
    public void supprimeAdmin(@PathVariable("id") Long id) {
        commentaireService.supprimerCommentaire(id);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Commentaire> updateCommentaire(@PathVariable Long id, @RequestBody Commentaire commentaire) {
        Commentaire updated = commentaireService.updateCommentaire(id, commentaire);
        return ResponseEntity.ok(updated);
    }
}
