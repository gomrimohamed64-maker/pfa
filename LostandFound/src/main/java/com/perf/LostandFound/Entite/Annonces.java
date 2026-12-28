package com.perf.LostandFound.Entite;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.util.List;

@Entity
public class Annonces {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) //id auto increment
    private Long id;
    private String nom;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String description;
    private String lieu;
    private String date;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String image;

    @ManyToOne
    private Adherant adherant;

    @OneToMany(mappedBy = "annonces", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Commentaire> commentaires;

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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLieu() {
        return lieu;
    }

    public void setLieu(String lieu) {
        this.lieu = lieu;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Adherant getAdherant() {
        return adherant;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public void setAdherant(Adherant adherant) {
        this.adherant = adherant;
    }
}
