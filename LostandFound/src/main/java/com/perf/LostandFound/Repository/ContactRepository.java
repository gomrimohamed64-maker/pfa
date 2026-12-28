package com.perf.LostandFound.Repository;

import com.perf.LostandFound.Entite.Contact;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRepository extends JpaRepository<Contact,Long> {

}
