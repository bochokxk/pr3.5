
import Pokemon from './pokemon.js';

import random, { el, createClickCounter, appendLog } from './utils.js';


const player1 = new Pokemon({
    name: 'Pikachu',
    hp: 100,
    type: 'electric',
    selectors: {
        name: 'name-character',
        hp: 'health-character',
        progressbar: 'progressbar-character'
    }
});

const player2 = new Pokemon({
    name: 'Charmander',
    hp: 100,
    type: 'fire',
    selectors: {
        name: 'name-enemy',
        hp: 'health-enemy',
        progressbar: 'progressbar-enemy'
    }
});

const enemy2 = new Pokemon({
    name: 'Bulbasaur',
    hp: 100,
    type: 'grass',
    selectors: {
        name: 'name-enemy2',
        hp: 'health-enemy2',
        progressbar: 'progressbar-enemy2'
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const [btnKick, btnSpecial, btnBattle] = [el('btn-kick'), el('btn-special'), el('btn-battle')];


    const countKick = createClickCounter('Thunder Jolt', 6, btnKick);
    const countSpecial = createClickCounter('Power Strike', 7, btnSpecial);
    const countBattle = createClickCounter('Battle Enemies', 8, btnBattle);


    if (btnKick) {
        btnKick.addEventListener('click', () => {
            if (countKick()) {
                player1.attack(player2, 8, 14, (damage) => {
                    console.log(`Pikachu атакував Charmander. Шкода: ${damage}. Залишилось HP: ${player2.hp.current}`);
                });
            }
        });
    }

 
    if (btnSpecial) {
        btnSpecial.addEventListener('click', () => {
            if (countSpecial()) {
                player1.attack(enemy2, 15, 25, (damage) => {
                    console.log(`Pikachu атакував Bulbasaur. Шкода: ${damage}. Залишилось HP: ${enemy2.hp.current}`);
                });
            }
        });
    }


    if (btnBattle) {
        btnBattle.addEventListener('click', () => {
            if (countBattle()) {
                const d1 = random(5, 20);
                const d2 = random(5, 20);
                
                player2.changeHP(d1, (damage) => {
                    appendLog({ 
                        text: `${player2.name} отримав ушкодження`, 
                        damage: damage, 
                        remainingHp: player2.hp.current 
                    });
                    console.log(`Battle: ${player2.name} отримав ${damage} шкоди`);
                });
                
                enemy2.changeHP(d2, (damage) => {
                    appendLog({ 
                        text: `${enemy2.name} отримав ушкодження`, 
                        damage: damage, 
                        remainingHp: enemy2.hp.current 
                    });
                    console.log(`Battle: ${enemy2.name} отримав ${damage} шкоди`);
                });
            }
        });
    }
});
