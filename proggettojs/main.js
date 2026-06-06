let agenda = {
    contatti: [
        { nome: 'João', telefono: '123456789' },
        { nome: 'Maria', telefono: '987654321' },
        { nome: 'Pedro', telefono: '555555555' },
        { nome: 'Ana', telefono: '111111111' }
    ],

    mostra_contatti : function() {
        this.contatti.forEach((contatto)=> {
            console.log(`Nome: ${contatto.nome}, Telefono: ${contatto.telefono}`)
        });
    },

    mostra_singolo_contatto : function(nome) {
        let contact = this.contatti.find((contatto)=> contatto.nome===nome);
        console.log(`Nome: ${contact.nome}, Telefono: ${contact.telefono}`);
    },

    aggiungi_contatto : function(nome, telefono) {
        this.contatti.push({ nome: nome, telefono: telefono });
    },

    rimuovi_contatto : function(nome) {
        this.contatti = this.contatti.filter((contatto)=> contatto.nome !== nome);
    },
    
    modifica_contatto : function(nome, nuovo_telefono) {
        let contact = this.contatti.find((contatto)=> contatto.nome===nome);
        if (contact) {
            contact.telefono = nuovo_telefono;
        }
}
};
agenda.aggiungi_contatto('Luisa', '222222222');
agenda.rimuovi_contatto('Pedro');
agenda.mostra_singolo_contatto('Maria');
agenda.modifica_contatto('Maria', '999999999');
agenda.mostra_contatti();
