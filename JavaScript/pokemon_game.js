//ポケモンバトルを作ろう

let pikachu = {
    name: "ピカチュウ",
    type: ["電気"],
    skill:"ちくでん",
    hp:175,
        move:[{
        name: "雷",
        type: "電気",
        power:110,
        accuracy:70,
    },
    {
        name: "かえんほうしゃ",
        type: "ほのお",
        power:95,
        accuracy:100
    },
    {
        name: "ハサミギロチン",
        type: "ノーマル",
        power:10000,
        accuracy:30
    },
    {
        name: "こうこうせい",
        type: "くさ",
        power:0,
        accuracy:30
    },
]   ,
attack(rand){
    console.log(`${this.name}のこうげき!`)
    console.log(`${this.name}の${this.move[rand].name}`);
        if(rand==0||rand==1){
            if(Math.random()*100>100-this.move[rand].accuracy){
                return this.move[rand].power;
            }else{
                return -1
            }
    }else{
        this.hp+=100;
        return 0;
    }
    
},
damage(d){
    if(d==1){
        console.log(`${this.name}はこうげきをかわした`)
    }else if(d!=0){
        console.log(`${this.name}に${d}のダメージ`);
        this.hp-=d;
        if(this.hp>0){
            console.log(`${this.name}は残りHPは${this.hp}`)
        }else{
            console.log(`${this.name}は倒れた🪦🪦🔴🔴❌❌💢`);
        }
    }
}  
}

let metagross= {
    name: "メタグロス",
    type: ["はがね","エスパー"],
    skill:"ちくでん",
    hp:300,
    move:[{
        name: "だいばくはつ",
        type: "ノーマル",
        power:250,
        accuracy:100,
    },
    {
        name: "バレットパンチ",
        type: "はがね",
        power:40,
        accuracy:100
    },
    {
        name: "ハサミギロチン",
        type: "ノーマル",
        power:40,
        accuracy:100
    },
    {
        name: "さいこふあんぐ",
        type: "ノーマル",
        power:85,
        accuracy:100
    },
    {
        name: "",
        type: "ノーマル",
        power:85,
        accuracy:100
    },

] ,
attack(rand){
    console.log(`${this.name}のこうげき!`)
    console.log(`${this.name}の${this.move[rand].name}`);
        if(rand==0||rand==1){
            if(Math.random()*100>100-this.move[rand].accuracy){
                return this.move[rand].power;
            }else{
                return -1
            }
    }else{
        console.log("しかしなにもおこらなかった")
        return 0;
    }  
},
damage(d){
    if(d==1){
        console.log(`${this.name}はこうげきをかわした`)
    }else if(d!=0){
        console.log(`${this.name}に${d}のダメージ`);
        this.hp-=d;
        if(this.hp>0){
            console.log(`${this.name}は残りHPは${this.hp}`)
        }else{
            console.log(`${this.name}は倒れた🪦🪦🔴🔴❌❌💢`);
        }
    }
}  
}

let typeChart={
    thunder:{
        ja:"でんき",
        strong:["水","ひこう"],
        weak:["じめん"]
    
    
    }
}

console.log(pikachu.move[1].name);
console.log(typeChart.thunder.ja);

//スペースキが押されたとき

document.addEventListener("keydown",(e)=>{
    let rm = Math.floor(Math.random()*4);
    if(e.code ==="Space"){
      console.log("-------")
      if(rm==1){
          let d = metagross.attack(rm);
          pikachu.damage(d);
          let r = Math.floor(Math.random()*4);
          d=pikachu.damage(r);
          metagross.damage(d);
      }else{
          let r = Math.floor(Math.random()*4);
          let d = pikachu.attack(r);
          metagross.damage(d)
          console.log("-------");
          d = metagross.attack(rm);
          pikachu.damage(d)
      }
}
});
