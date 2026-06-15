describe('Ujian Sistem Profil Pelajar', () => {

  it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {
    
    // Membuka fail index.html yang berada di folder utama projek
    cy.visit('./index.html'); 

    // Mengisi maklumat borang
    cy.get('#namaPelajar').type('Ahmad Danial');
    cy.get('#programPelajar').select('Multimedia');
    cy.get('#emelPelajar').type('danial@email.com');

    // Mengklik butang Papar Maklumat
    cy.contains('button', 'Papar Maklumat').click();

    // Memastikan keputusan profil dipaparkan dengan betul
    cy.get('#hasil-paparan').should('be.visible');
    cy.get('#outputNama').should('have.text', 'Ahmad Danial');
    cy.get('#outputProgram').should('have.text', 'Multimedia');
    cy.get('#outputEmel').should('have.text', 'danial@email.com');
  });

});
