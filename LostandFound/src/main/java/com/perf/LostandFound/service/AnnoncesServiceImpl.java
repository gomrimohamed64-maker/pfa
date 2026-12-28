package com.perf.LostandFound.service;

import com.perf.LostandFound.Entite.Adherant;
import com.perf.LostandFound.Entite.Annonces;
import com.perf.LostandFound.Repository.AdherantRepository;
import com.perf.LostandFound.Repository.AnnoncesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AnnoncesServiceImpl implements AnnoncesService{
@Autowired
    AdherantRepository adherantRepository;
    @Autowired
     AnnoncesRepository annoncesRepository;
    @Autowired
    AdherantService adherantService;


    @Override
    public Annonces ajouterAnnonce(Annonces annonces,Long adherantId) {

        Adherant adherant=adherantRepository.findById(adherantId)
                .orElseThrow(() -> new RuntimeException("Adherant not found"));
                annonces.setAdherant(adherant);

        return annoncesRepository.save(annonces);
    }

    @Override
    public List<Annonces> afficherToutes() {
        return annoncesRepository.findAll();
    }

    @Override
    public Optional<Annonces> afficherAnnoncesById(Long id) {
        return annoncesRepository.findById(id);
    }

    @Override
    public Annonces getById(Long id) {
        return annoncesRepository.findById(id).get();
    }
    @Override
    public void supprimerAnnonces(Long id) {
       annoncesRepository.deleteById(id);

    }

}
