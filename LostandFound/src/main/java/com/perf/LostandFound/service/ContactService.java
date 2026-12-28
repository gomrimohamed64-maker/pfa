package com.perf.LostandFound.service;

import com.perf.LostandFound.Entite.Contact;

import java.util.List;

public interface ContactService {
    Contact ajouterContact(Contact contact);
    List<Contact> afficherContact();
    void supprimerContact(Long id);
}
