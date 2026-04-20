let bowling = {
    'giocatori': [
        {'name': 'Lucia', 'scores': []},
        {'name': 'Emanuele', 'scores': []},
        {'name': 'Luca', 'scores': []},
        {'name': 'Alessia', 'scores': []}
    ],

    'set_punteggi': function() {
        this.giocatori.forEach((giocatore) => {
            for (let i = 0; i < 10; i++) {
                giocatore.scores.push(Math.floor(Math.random() * 10) + 1);
            }
        });
    },

    'ottieni_somma': function(punti) {
        let totale = 0;
        punti.forEach(punteggio => totale += punteggio);
        return totale;
    },

    'aggiungi_giocatore': function(nuovoNome) {
        let nuovoGiocatore = {'name': nuovoNome, 'scores': []};
        this.giocatori.push(nuovoGiocatore);
    },

    'classifica': function() {
        this.giocatori.sort((a, b) => this.ottieni_somma(b.scores) - this.ottieni_somma(a.scores));
        
        this.giocatori.forEach((n) => {
            console.log(n.name + ": " + this.ottieni_somma(n.scores));
        });
    },

    'vincitore': function() {
        this.giocatori.sort((a, b) => this.ottieni_somma(b.scores) - this.ottieni_somma(a.scores));
        let n = this.giocatori[0];
        console.log("Il vincitore è " + n.name + " con " + this.ottieni_somma(n.scores) + " punti");
    }
};

bowling.aggiungi_giocatore('Elena');
bowling.set_punteggi();
bowling.classifica();
bowling.vincitore();