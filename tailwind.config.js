// New Tailwind class in index.html? Rebuild: npx tailwindcss@3.4.17 -o assets/tailwind.css --minify
var v=function(n){return 'rgb(var(--c-'+n+') / <alpha-value>)';};
module.exports={content:["./index.html"],darkMode:"class",theme:{extend:{
  colors:{
    "ink":v("ink"),"paper":v("paper"),"signal":v("signal"),
    "background":v("surface"),"on-background":v("on-surface"),
    "surface":v("surface"),"surface-dim":v("surface"),"surface-bright":v("surface-lowest"),
    "surface-container-lowest":v("surface-lowest"),"surface-container-low":v("surface-low"),
    "surface-container":v("surface-container"),"surface-container-high":v("surface-high"),
    "surface-container-highest":v("surface-highest"),"surface-variant":v("surface-highest"),
    "on-surface":v("on-surface"),"on-surface-variant":v("on-surface-variant"),
    "outline":v("outline"),"outline-variant":v("outline-variant"),
    "primary":v("primary"),"on-primary":v("on-primary"),
    "primary-container":v("primary-container"),"on-primary-container":v("on-primary-container"),
    "secondary":v("secondary"),"tertiary":v("tertiary")
  },
  borderRadius:{"sm":"0.25rem","DEFAULT":"0.375rem","lg":"0.5rem","xl":"1.25rem","2xl":"1.5rem","full":"9999px"},
  boxShadow:{
    "hard-sm":"3px 3px 0 0 rgb(var(--shadow-ink))",
    "hard":"6px 6px 0 0 rgb(var(--shadow-ink))",
    "hard-lg":"9px 9px 0 0 rgb(var(--shadow-ink))"
  },
  spacing:{"gutter-sm":"1rem","gutter":"1.5rem","margin":"1.5rem","space-xs":"0.25rem","space-sm":"0.5rem","margin-sm":"1rem","space-md":"1rem","gutter-lg":"2rem","space-xl":"2.5rem","margin-lg":"3rem","space-lg":"1.5rem"},
  fontFamily:{
    "display":["Space Grotesk","system-ui","sans-serif"],"mono":["JetBrains Mono","ui-monospace","monospace"],
    "headline-xl":["Space Grotesk"],"headline-xl-mobile":["Space Grotesk"],"headline-lg":["Space Grotesk"],"headline-lg-mobile":["Space Grotesk"],
    "headline-md":["Space Grotesk"],"headline-sm":["Space Grotesk"],
    "body-lg":["Space Grotesk"],"body-md":["Space Grotesk"],"body-sm":["Space Grotesk"],
    "label-lg":["JetBrains Mono"],"label-md":["JetBrains Mono"],"label-sm":["JetBrains Mono"]
  },
  fontSize:{
    "headline-xl":["48px",{"lineHeight":"1.05","letterSpacing":"-0.04em","fontWeight":"700"}],
    "headline-xl-mobile":["32px",{"lineHeight":"1.1","letterSpacing":"-0.03em","fontWeight":"700"}],
    "headline-lg":["32px",{"lineHeight":"1.15","letterSpacing":"-0.03em","fontWeight":"700"}],
    "headline-lg-mobile":["24px",{"lineHeight":"1.2","letterSpacing":"-0.02em","fontWeight":"700"}],
    "headline-md":["24px",{"lineHeight":"32px","letterSpacing":"-0.02em","fontWeight":"600"}],
    "headline-sm":["18px",{"lineHeight":"26px","letterSpacing":"-0.01em","fontWeight":"600"}],
    "body-lg":["16px",{"lineHeight":"26px","letterSpacing":"0em","fontWeight":"400"}],
    "body-md":["15px",{"lineHeight":"24px","letterSpacing":"0em","fontWeight":"400"}],
    "body-sm":["14px",{"lineHeight":"21px","letterSpacing":"0em","fontWeight":"400"}],
    "label-lg":["13px",{"lineHeight":"18px","letterSpacing":"0.02em","fontWeight":"500"}],
    "label-md":["12px",{"lineHeight":"16px","letterSpacing":"0.04em","fontWeight":"500"}],
    "label-sm":["11px",{"lineHeight":"14px","letterSpacing":"0.06em","fontWeight":"500"}]
  }
}}};
