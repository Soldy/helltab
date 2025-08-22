window.onload=function(){
    const list = ['a','b','c'];
    const tabs = {}; 
    for (let i of list){
        const el = document.createElement('div');
        el.textContent = i.toString();
        el.className = 'testTabElement';
        tabs[i] = el;
    };
    const hellTab = new hellTabClass();
    for (let i in tabs){
        hellTab.add(i, tabs[i]);
    };
    document
      .getElementsByTagName('body')[0]
      .appendChild(
        hellTab.render()
    );
}
