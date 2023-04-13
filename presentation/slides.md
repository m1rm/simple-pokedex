---
marp: true
theme: chefkoch
paginate: true
---
<style scoped>
    h3 {
        margin: 128px 0 0 0;
        padding: 0;

    }
    h3, h4 {
        color: #FFE894;
    }
</style>
### Container Queries
#### What? - How? - Why?
![bg](assets/curiousGeorge1.jpg)

---

## What?
 [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Container_Queries) : "...apply styles to an element based on the size of the element's container."
![width:800px](assets/containerQuerySchema.png)

---

## How?
- **container-type**: Dimension auf die reagiert wird
- **naming**: Container auf den reagiert wird
- **logical keywords**: Bedingung für Reaktion

---
## container-type
- **size**: query reagiert auf inline & block dimensions
- **inline-size**: query reagiert auf inline dimension
- **normal**: nur style queries

see also: [MDN Logical Properties Sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties/Sizing)

---
## container-name
- **ohne** Benennug: Styles werden auf den nearest ancestor mit containment-context angewendet
- **mit** Benennung: containment-context auf den reagiert werden soll, kann angegeben werden

see also: [MDN container-name](https://developer.mozilla.org/en-US/docs/Web/CSS/container-name)

---
## @container
```css
.someclass {
    container-type: inline
    container-name: wrapper
}

@container wrapper(min-width: 500px) {
    .card-content {
        display: flex;
    }
}
```
---
## Talk is cheap show me the code!
![bg width:400px](assets/white.png)
![bg width:400px](assets/tuxie.png)
![bg width:400px](assets/white.png)


---
## Why?
![width:700px](assets/mediaQueryLimits.png)
- Anwendungsfall zählt
- Vorher: media queries, die ggfs. umständlich sind
---
## Sources
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Container_Queries
- https://caniuse.com/css-container-queries
## Nice to check out
- https://kulturbanause.de/blog/css-container-queries-mit-container/


---
![bg](assets/questions.png)

