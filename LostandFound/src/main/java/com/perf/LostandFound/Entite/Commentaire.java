package com.perf.LostandFound.Entite;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Commentaire {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    Adherant adherant;
    @ManyToOne
    Annonces annonces;
    private String comment;


}
