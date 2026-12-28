package com.perf.LostandFound.service;

import com.perf.LostandFound.Entite.Adherant;
import com.perf.LostandFound.Repository.AdherantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class AdherantServiceImpl implements AdherantService{
    @Autowired
    AdherantRepository adherantRepository;
    @Override
    public Adherant ajouterAdherant(Adherant adherant) {
        return adherantRepository.save(adherant);
    }

    @Override
    public Adherant modifierAdherant(Adherant adherant) {
        return adherantRepository.save(adherant);
    }

    @Override
    public List<Adherant> afficherAdherant() {
        return adherantRepository.findAll();
    }

    @Override
    public void supprimerAdherant(Long id) {
        adherantRepository.deleteById(id);

    }

    @Override
    public Optional<Adherant> afficherAdherantById(Long id) {
        return adherantRepository.findById(id);
    }
}
