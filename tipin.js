 export default {
  props: ['modelValue', 'tip']
   ,inheritAttrs: false
  ,emits: ['update:modelValue']
  ,data() 
  {
    var id = "id"+(100000000000000000000 + Math.random()*799999999999999999999).toFixed();
    var style = 
    `
/* Tooltip container */
#${id} {
  position: relative;
  display: inline-block;
  border-bottom: 1px dotted black; /* If you want dots under the hoverable text */
}

/* Tooltip text */
#${id} .tooltiptext {
  visibility: hidden;
  width: 120px;
  background-color: #555;
  color: #fff;
  text-align: center;
  padding: 5px 0;
  border-radius: 6px;

  /* Position the tooltip text */
  position: absolute;
  z-index: 1;
  bottom: 125%;
  left: 50%;
  margin-left: -60px;

  /* Fade in tooltip */
  opacity: 0;
  transition: opacity 0.3s;
}

/* Tooltip arrow */
#${id} .tooltiptext::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  margin-left: -5px;
  border-width: 5px;
  border-style: solid;
  border-color: #555 transparent transparent transparent;
}

/* Show the tooltip text when you mouse over the tooltip container */
#${id}:hover .tooltiptext {
  visibility: visible;
  opacity: 1;
}    
    `
    var s = document.createElement("style");
    s.innerHTML  = style;
    document.head.appendChild(s);
    return {rando: id }
  }
  ,template: 
   `
<div  :id="$attrs.id||rando">

      <input
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        :placeholder="$attrs.placeholder||tip"
      />
      <span class="tooltiptext">{{tip}}</span>
</div>
  `
}













