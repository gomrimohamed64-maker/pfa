package com.perf.LostandFound.RestController;

import com.perf.LostandFound.Entite.Admin;
import com.perf.LostandFound.Entite.Contact;
import com.perf.LostandFound.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping(value = "/Contact")
@CrossOrigin("*")
public class ContactRestConroller {
    @Autowired
    ContactService contactService;
    @RequestMapping(method = RequestMethod.POST)
    public Contact ajouterContact(@RequestBody Contact contact){
        return contactService.ajouterContact(contact);

    }
    @RequestMapping(method = RequestMethod.GET)
    public List<Contact> afficherContact(){
        return contactService.afficherContact();
    }


    @RequestMapping(method = RequestMethod.DELETE,value = "/{id}")
    public void supprimeAdmin(@PathVariable("id") Long id) {
        contactService.supprimerContact(id);
    }

}
