package com.perf.LostandFound.service;

import com.perf.LostandFound.Entite.Adherant;
import com.perf.LostandFound.Entite.Annonces;
import com.perf.LostandFound.Entite.Commentaire;
import com.perf.LostandFound.Repository.AdherantRepository;
import com.perf.LostandFound.Repository.AnnoncesRepository;
import com.perf.LostandFound.Repository.CommentaireRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class CommentaireServiceImpl implements CommentaireService{
    @Autowired
    CommentaireRepository commentaireRepository;
    @Autowired
    AdherantRepository adherantRepository;
    @Autowired
    AnnoncesRepository annoncesRepository;
    @Override
    public List<Commentaire> afficherCommentaire() {
        return commentaireRepository.findAll();
    }

    @Override
    public List<Commentaire> ListTop3Commentaire(Long id) {
        return commentaireRepository.findTop5ByAnnoncesIdOrderByIdDesc(id);
    }

    @Override
    public Commentaire ajoutercommentaire(Long adherantId, Long annoncesId, Commentaire commentaire) {
        Adherant adherant=adherantRepository.findById(adherantId)
                .orElseThrow(() -> new RuntimeException("Adherant not found"));
        Annonces annonces=annoncesRepository.findById(annoncesId)
                .orElseThrow(() -> new RuntimeException("Annonces not found"));
        commentaire.setAdherant(adherant);
        commentaire.setAnnonces(annonces);
        commentaire.setComment(commentaire.getComment());
        return commentaireRepository.save(commentaire);



    }
    @Override
    public void supprimerCommentaire(Long id) {
        commentaireRepository.deleteById(id);

    }

    @Override
    public Commentaire updateCommentaire(Long id, Commentaire commentaireRequest) {
        Commentaire existingComment = commentaireRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Comment not found"));

        existingComment.setComment(commentaireRequest.getComment());
        // We generally don't update adherant or annonce fk for a comment update, just the text.
        
        return commentaireRepository.save(existingComment);
    }
}
