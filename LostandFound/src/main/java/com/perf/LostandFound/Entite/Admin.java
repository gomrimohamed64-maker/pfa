package com.perf.LostandFound.Entite;

import jakarta.persistence.*;

@Entity //ta3mili clase admin fi bd aawil manrani spring
public class Admin {
    @Id //cle primaire
    @GeneratedValue(strategy = GenerationType.IDENTITY) //id auto increment
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String mdp;
    private String role;
    @Lob //3andi data kbira bach nsayvaha
    @Column(columnDefinition = "LONGTEXT")  //@Column(columnDefinition = "LONGTEXT") permet de définir le type de la colonne dans la base de données comme LONGTEXT, pour stocker des textes très longs.
    private String image;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getPrenom() {
        return prenom;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMdp() {
        return mdp;
    }

    public void setMdp(String mdp) {
        this.mdp = mdp;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }
}
