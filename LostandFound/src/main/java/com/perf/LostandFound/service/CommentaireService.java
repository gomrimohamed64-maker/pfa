package com.perf.LostandFound.service;

import com.perf.LostandFound.Entite.Annonces;
import com.perf.LostandFound.Entite.Commentaire;

import java.util.List;

public interface CommentaireService {
    List<Commentaire> afficherCommentaire();
    List<Commentaire> ListTop3Commentaire(Long id);
    Commentaire ajoutercommentaire(Long adherantId,Long annoncesId,Commentaire commentaire);
    void supprimerCommentaire(Long id);
    Commentaire updateCommentaire(Long id, Commentaire commentaire);

}
