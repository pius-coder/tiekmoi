const IMG={"camry": "/demo/yamodrive/camry.webp", "camry-s": "/demo/yamodrive/camry-s.webp", "x50": "/demo/yamodrive/x50.webp", "x50-s": "/demo/yamodrive/x50-s.webp", "highlander": "/demo/yamodrive/highlander.webp", "highlander-s": "/demo/yamodrive/highlander-s.webp", "x70": "/demo/yamodrive/x70.webp", "x70-s": "/demo/yamodrive/x70-s.webp", "dashing": "/demo/yamodrive/dashing.webp", "dashing-s": "/demo/yamodrive/dashing-s.webp", "ml": "/demo/yamodrive/ml.webp", "ml-s": "/demo/yamodrive/ml-s.webp", "x90": "/demo/yamodrive/x90.webp", "x90-s": "/demo/yamodrive/x90-s.webp", "t1": "/demo/yamodrive/t1.webp", "t1-s": "/demo/yamodrive/t1-s.webp", "t2": "/demo/yamodrive/t2.webp", "t2-s": "/demo/yamodrive/t2-s.webp", "gxr": "/demo/yamodrive/gxr.webp", "gxr-s": "/demo/yamodrive/gxr-s.webp", "prado": "/demo/yamodrive/prado.webp", "prado-s": "/demo/yamodrive/prado-s.webp", "lc300": "/demo/yamodrive/lc300.webp", "lc300-s": "/demo/yamodrive/lc300-s.webp"},DIM={"camry": 1.6117, "x50": 1.9214, "highlander": 1.6327, "x70": 1.6794, "dashing": 1.4865, "ml": 2.0323, "x90": 2.0465, "t1": 1.9214, "t2": 1.6635, "gxr": 1.5971, "prado": 1.4379, "lc300": 1.9775},CARTE={"r":{"CM-SU":"M169.5 565.6L163.7 563.4L147.8 564.5L148 566.4L146.3 571.6L77.2 571.6L71 569.2L67.8 566.4L67.2 562.4L68.2 560.5L68.4 550.8L71.1 540.8L71.3 534.1L75.5 523.6L72.5 514.4L78.7 510.2L81 505.3L81.1 501.4L84.3 497.6L87.5 496.3L90.1 497.9L90 500.6L93 509.3L114.8 503.4L120.2 502.8L121.7 506.1L126.3 505.6L132.2 506.6L133.7 508.6L135.1 513.8L137.2 515.5L138 518.1L140.8 520.9L158.7 520.2L165.6 517.1L168.5 510.7L174.2 507.5L176.3 503.7L188.4 509.8L188 511.9L192 511.3L193.1 510.6L195.5 502.9L205.7 493.4L207.3 493.3L211.1 498.7L210.5 506.4L217.8 514.7L219.7 518.1L221 523L221.2 528.9L222.9 531.8L230.9 534.5L232 533.4L233.3 534.6L237.3 535.6L238.3 534.9L238.9 536L239.7 534.8L243.4 535.2L244 534.6L246.8 537.1L247.4 538.7L248.7 538.8L247.7 536.7L248.1 535.6L251 537.7L252.5 537L255.8 539.1L259.6 538.9L259.6 536.1L261.5 536.7L261.1 535.5L265.7 532.8L267.8 572L248.7 571.8L248.2 567.6L246 566.1L244.4 566.5L241.9 565.4L235.5 567.5L229.5 566.5L226.6 567.4L223.5 566.5L220.4 567.9L206.3 564.8L201.5 565.3L198.2 563.8L192 565.6Z","CM-EN":"M310.3 4.2L311.7 6.7L310.8 10.9L313.9 13.8L314 16.2L314.9 16.3L315.2 17.6L317.5 16.9L319.9 19.1L322.2 19L321.8 21.6L322.4 22.4L323.5 21L325.3 23.5L327.9 23.2L330.2 30.7L329.5 32.7L330.9 33.2L332.5 39.5L332 45.8L332.7 47.2L332 48.6L335.5 51.8L337.9 50.9L339.9 52.2L339.9 56L341.5 58.1L339.8 58.6L340.6 60.4L339.5 61.7L339.6 63L341.4 64.4L343 68L341.6 69.8L342.3 70.9L341.2 71.2L340.7 73.3L344.3 81.2L340.4 87.2L339.9 91.3L340.6 92.8L339 95.4L338.4 99.4L339.1 109.3L341.4 114.3L340.7 119.8L345.1 128.7L344.2 131.7L344.5 134L348.6 135.8L351.7 140.7L352.9 145L360.1 151.6L362 154.4L372.7 161.8L360.1 164.9L357.2 165L348.4 162.2L345.4 162.1L342.5 162.5L339 164.3L332 163.4L325.5 165.4L308.2 161.6L295.5 162.4L295.4 158.3L288.2 156.5L283.3 151.3L270.3 149.5L268.8 149.8L267.2 151.7L268.2 155.1L263 157.2L256.1 158L253.8 155.2L255.4 154.1L256.8 151.5L256.5 148.5L262.8 125.8L272.1 112.6L272.6 108.1L276 105.4L280.5 98.1L284.4 94.5L291.7 96.6L293.9 96.5L297.4 93.8L299.8 93.2L304.5 88.9L316.2 83L317.4 80.8L317.6 76L313.5 71.8L316 68L317.9 59.2L316.7 55L317.7 54.4L318.4 50.1L320.1 47.3L319.2 46.5L317.1 47L313.8 44L314.5 43.2L312.1 41.5L312.1 39.7L310.6 38.9L295.2 37.2L294.6 28L288.7 0.2L307.1 0Z","CM-NO":"M295.5 162.4L294.4 162.7L291.6 169.1L285.7 175L282.6 180.3L287.2 183.9L302 201L303.5 204.9L326.6 223.5L329.3 223.6L332.1 225.5L334.2 227.9L335 230.7L340 232.4L346.8 241L355.2 259L360.2 274.5L362.6 276.3L366.5 276.9L365.8 285.4L359.1 295.6L359.8 298L358.2 298.2L357.3 299.7L350.1 304.5L347.4 304.5L342.3 308.4L337.8 309.2L321.3 317.1L319.5 317L317.6 315.1L314.4 314.4L310.9 309.8L303.3 309.4L302.1 302.2L297 297.5L295.9 294.9L292.5 291.9L290.7 288.4L280.3 287.1L279.4 286.1L279.3 283.8L278.1 283.1L271 284.5L266.8 284.2L260.7 287.6L252.4 282.2L248.7 281.4L247.3 282.8L246.5 286.6L239.9 287.3L233.2 284.4L220.7 282L214.9 278.9L214.4 275.3L215.2 273.3L213.5 270.4L206.3 268.8L196.4 259.8L193.6 256.2L193.3 245.9L195.6 243.7L198.7 243.9L202.5 240.1L200.6 234.2L203.5 234.7L206.6 233.4L210.5 234.4L215.8 231.6L218.3 226.8L221.6 226.3L222.8 224.8L224.5 212.7L224.2 208.6L228.1 200L227.3 195.3L225.5 194.9L232.5 188.9L243.6 185.3L247.1 171.7L244.4 167L246 164L245.4 159L246.3 157.2L253.8 155.2L256.1 158L262.2 157.4L268.2 155.1L267.2 151.7L268.8 149.8L278.8 150.2L284 151.8L288.2 156.5L295.4 158.3Z","CM-AD":"M176.5 294.7L182.6 288.3L182.5 280.8L191.5 268.1L191 261.2L193.6 256.2L196.4 259.8L206.3 268.8L213.5 270.4L215.2 273.3L214.4 275.3L214.9 278.9L220.7 282L233.2 284.4L239.9 287.3L246.5 286.6L247.3 282.8L248.7 281.4L252.4 282.2L260.7 287.6L266.8 284.2L271 284.5L278.1 283.1L279.3 283.8L279.4 286.1L280.3 287.1L290.7 288.4L292.5 291.9L295.9 294.9L297 297.5L302.1 302.2L303.3 309.4L310.9 309.8L314.4 314.4L317.6 315.1L319.5 317L322.5 316.7L337.8 309.2L342.3 308.4L347.4 304.5L350.1 304.5L347 309.7L347 313.8L344.4 316.1L339.1 330.1L333.8 333.6L326 350.2L325.5 354.1L322.7 357.3L315.3 360.9L313.1 360.9L307.8 366.7L305.2 364.8L302.9 366.6L295.3 368L288.3 369L284 367.8L277.8 370L273 370.6L208.6 370.7L207.4 370.2L204.3 365.4L197.7 360.6L193.9 360L189.5 361.8L186.4 361.9L183.6 360.8L180.2 357.3L178.3 357.6L178.3 358.7L177 358.3L173.6 360.5L170.5 360.7L161.6 367.2L144.7 371.2L145.8 368L144.3 361.6L145.1 358.1L143.4 356.6L139.3 355.6L140.3 352.1L140.1 347.9L146.2 347.9L149.8 346L151.2 340.9L156 338.7L158.8 333.5L159.2 330.7L157.5 327.7L158.7 324.9L165.5 318.9L168 318.6L171.6 314.7L174.9 314.3L174.7 311.8L170.1 305.8L167.8 304.7Z","CM-NW":"M61.7 342.8L65.7 330.3L66.7 329.2L69.9 330.1L71.1 329.6L85.1 318L86.2 319L86.9 322.9L88.6 324.8L103.4 325L103.6 323L105.5 321L106.3 315L107.7 311.6L108.9 315.4L109.9 316.2L120.8 321.3L123.2 328.1L124.9 329.7L129.7 330.6L131.5 332L132.5 334.1L132.7 340.8L134.6 347.3L136.9 348.3L140.1 347.9L140.3 352.1L139.3 355.6L136.7 357.9L134.3 358.5L130.2 358L129.4 365L127.9 366.9L122 369.2L121.1 370.4L115.2 369.2L113.6 369.6L108.5 379.2L94.5 381.1L92.6 385.3L90.6 383.2L86.8 382.2L82.6 385L76.4 383.2L73.5 384.8L65.6 381.5L63.8 379L60.7 378.7L57.3 375.3L57.7 372L56.7 369.6L63.7 364L66.3 363.9L67 362.4L67.5 356.9L63.8 345.5Z","CM-SW":"M59.2 343.5L61.7 342.8L63.8 345.5L67.5 356.9L66.3 363.9L63.7 364L56.7 369.6L57.7 372L57.3 375.3L60.7 378.7L63.8 379L67.2 382.3L73.5 384.8L76.4 383.2L81 384.5L82.6 385L83.5 387.1L83.2 388.1L80.9 388.9L76 393.5L72.9 403L64.9 408.1L66.2 412.7L70 419.5L66.8 421.6L65.5 425.2L67 427.8L62.9 432.4L62.1 436.4L59.2 439.7L58.9 441.4L55.7 442L52.8 446.4L52.2 450.9L52.8 453.1L48.9 460L48.5 462.8L53.3 464.1L54.9 466.9L52.5 469.9L50.6 469.7L46.2 477.2L42.9 479.6L41.4 477.4L42.6 473.9L41.4 474.2L38.7 477.6L36.6 477.4L36.6 475.1L35.9 474.6L32.1 474.6L24.2 470.3L25.2 464.2L21.5 458.9L20.2 451.4L22.4 446.6L20.5 448.2L20.6 444.8L17.8 442L17.2 442.6L18.8 445L18.8 447L15.2 444.1L16 445.9L14.7 447.2L11.4 445.1L8.1 439L7.8 436.9L6.9 438.2L7.3 439.7L9.4 446.2L11 447.3L11.3 448.7L3.7 449.8L3.1 449.5L4.6 447.6L3.4 447.3L2.2 449L0.3 447.9L0.3 445.8L1.1 445.9L2.4 443.4L1.1 443.9L0.3 442.6L3.5 438.7L3.8 433.4L5.6 432L5 429.4L6.9 427.5L12.6 416.7L15.3 414.8L16.7 407.7L16.1 405.2L17.9 400.5L17.6 397.4L20.7 392L16.3 386.3L18.8 382.5L17.7 379.7L21.6 375.8L24.8 376.3L25.4 373.7L32.8 366L39.9 360.2L43.4 354.4L47.7 353L49.2 350L54.2 347.6L57 343.8Z","CM-ES":"M399.4 567.9L400 568.6L397.5 570.7L396.5 569.8L394.6 570.1L393.7 572.5L394 574.7L393.2 575.8L392.6 581.4L394.5 583.8L397.5 594.2L396.7 595.2L395.2 595L392.8 598.4L390.4 594.8L389.9 592.3L386.3 591.7L385.4 590.5L383.5 591.1L382.8 589.5L374 583.8L362.4 581.5L354.8 584.4L352.9 583.2L352.6 581.2L348.3 578.2L345.2 578.1L344.5 579.7L343.4 579.4L341.2 581.4L340.6 580.4L338.8 580.5L336.3 578.5L334.9 580L331.7 579.9L332.5 577.2L329.9 574.2L329 576.3L325.1 576.8L324.9 575.1L323.1 575.1L324.2 574.3L322.4 573.8L322.8 575.1L320.2 573.2L318.4 573L318.8 572.2L314.5 569.3L313.8 571.6L307.8 573.4L305.3 571.8L302 571.3L299.2 572.3L267.8 572L265.7 532.8L261.1 535.5L261.5 536.7L259.6 536.1L259.6 538.9L255.8 539.1L252.5 537L251 537.7L248.1 535.6L247.7 536.7L248.7 538.8L247.4 538.7L246.8 537.1L244 534.6L243.4 535.2L239.7 534.8L238.9 536L238.3 534.9L237.3 535.6L233.3 534.6L232 533.4L230.9 534.5L222.9 531.8L221.2 528.9L221 523L219.7 518.1L217.8 514.7L210.3 505.8L211.1 498.7L213.1 493.9L213.3 488.6L208.4 485.1L207.7 482.4L211 479.4L216 477.9L219.2 474.6L222.6 472.6L221.4 468.4L223.7 460.2L223 457.2L224.7 455.8L228.3 447.1L231.9 445.3L238.7 446.1L243.9 445.6L245.8 433L242.4 426.4L235.9 424.4L236.2 421.1L234.2 417.3L224.3 407.5L231.7 406.4L234.5 401.8L237.1 394.8L230.2 380.5L227.2 376.4L227.3 370.8L273 370.6L277.8 370L284 367.8L288.3 369L295.3 368L302.9 366.6L305.2 364.8L307.8 366.7L307.1 368.3L306 368L305.5 368.8L308.6 372.4L309.5 375L312.9 375.7L315.7 374.8L317.4 377.9L318.1 384.5L316 391.3L317.4 397.2L316.1 402.2L312.3 408L313.4 409.5L317.8 411.4L319.6 414.6L319.6 423.3L321.8 432.9L321.2 435.6L322.6 443L325.8 447L337 453.9L340.6 460.2L342 469.2L344.2 469.9L345 471.7L347.1 472.2L347.3 472.8L343.1 474.5L338.6 474.2L341.7 481.5L346.2 488.2L378.1 522.3L384.7 522.8L386.6 524.7L388.1 528.9L390.6 529L392.1 531.1L394.2 536.5L392.3 539.1L392.3 543L394.9 543.5L393.9 545.6L395 549.6L393.9 553.5L395.5 559.9Z","CM-LT":"M49.2 471.5L50.9 472.4L53.4 476.1L52.6 477.1L49.1 473.9L48 474.2L47.6 475.1L49.4 476.4L49.2 479.1L50.5 480L47.1 480.7L42.9 479.6L46.2 477.2ZM74 513.8L71.8 513L66.3 505L59 499.7L61.5 498.8L65.7 495.5L68.3 495L66.6 494.5L62.4 496.5L58.2 496.5L58.2 495.1L59 494.7L54.1 485L56.6 488.2L58.1 488.6L60.1 488.6L57.4 487.6L56.3 485.5L58 482.1L59.9 483.9L61 484.1L61.5 482.8L64.4 485L64 482.8L64.8 482.8L61.2 481.3L60.8 480.3L62.8 479.1L65.4 478.9L65.4 477.8L60.2 478.7L57.8 477.6L58.9 475.1L60.8 473.8L63 470.3L64.6 469.6L64.9 468.4L62.2 470.6L61.9 469.6L61 470.3L58.3 473.9L54.7 474.7L54.8 473.5L54.1 474.2L53 473.7L51.6 471.5L51.8 470.2L54.9 466.9L54.4 465.1L48.5 462.8L48.9 460L52.8 453.1L52.2 450.9L52.8 446.4L55.7 442L58.9 441.4L59.2 439.7L62.1 436.4L62.9 432.4L67 427.8L65.5 425.2L66.1 423.2L67.7 420.5L70 419.5L66.2 412.7L64.9 408.1L67.3 407.1L69.1 404.9L70.9 404.5L70.5 408.3L71.9 409.5L74 408.5L76.8 410.5L77.8 413.1L77.5 416.9L78.7 419.4L80.9 420.8L83.8 427L85.5 426.9L87.4 423.2L90.1 421.3L91.1 419L97.1 418.5L100.1 425.5L103.8 428L101.7 431.6L96.9 435.5L96.9 438.6L102.9 436.2L103.7 438.4L103.3 440.4L98.6 446.7L98.5 449.7L101.2 449.8L108.3 452.8L114.3 448.2L116.3 450.2L117.8 448.6L119.7 443.3L125.2 442.8L125.5 449.4L127.2 453.8L129.8 458.2L135.9 464.1L128.1 468.5L115.1 472.4L111.6 479.1L111.5 485.7L109.6 488.9L108.5 488.9L106.6 486.7L101.7 483.9L98.9 485.3L97.1 487.7L94.8 497.3L91.7 499.4L87.5 496.3L84.3 497.6L81 501.6L81 505.3L78.9 509.9Z","CM-OU":"M134.3 358.5L136.7 357.9L139.3 355.6L144.9 357.5L144.3 361.6L145.8 368L144.7 371.2L143.4 372.3L144.1 373.5L143 374.8L143.8 380.3L145.9 381.8L140.5 387.4L140.9 388.1L139.4 390.6L140.5 395.4L138.8 399.6L139.4 401.2L136.3 405.3L133.8 406.8L133.8 413L129.7 415.7L126.8 424.8L125.7 425.5L122.6 425.2L119 422.4L116.3 425L109.2 428.4L103.8 428L100.1 425.5L97.1 418.5L91.1 419L90.1 421.3L87.4 423.2L85.5 426.9L83.8 427L80.9 420.8L78.7 419.4L77.5 416.9L77.8 413.1L76.8 410.5L74 408.5L71.9 409.5L70.5 408.3L70.9 404.5L72.9 403L76 393.5L80.9 388.9L83.2 388.1L82.6 385L86.2 382.3L90.6 383.2L92.6 385.3L94.5 381.1L108.5 379.2L113.6 369.6L115.2 369.2L121.1 370.4L122 369.2L125.5 368.3L129.4 365L130.2 358Z","CM-CE":"M180.2 357.3L183.6 360.8L186.4 361.9L189.5 361.8L193.9 360L197.7 360.6L204.3 365.4L207.4 370.2L208.6 370.7L227.3 370.8L227.2 376.4L230.2 380.5L237.1 394.8L234.5 401.8L231.7 406.4L224.3 407.5L234.2 417.3L236.2 421.1L235.9 424.4L243.1 427.2L245.8 433L244.3 444.8L243.4 445.8L238.7 446.1L231.4 445.3L227.7 447.8L225.4 454.5L223 457.2L223.7 460.2L221.4 468.4L222.6 472.6L219.2 474.6L216 477.9L211 479.4L207.7 482.4L208.4 485.1L213.3 488.6L213.1 493.9L211.1 498.7L207.6 493.5L205.7 493.4L195.5 502.9L193.1 510.6L192 511.3L188 511.9L188.4 509.8L176.3 503.7L174.2 507.5L168.5 510.7L165.1 517.5L158.7 520.2L140.8 520.9L138 518.1L137.2 515.5L135.1 513.8L133.7 508.6L132.2 506.6L126.3 505.6L121.7 506.1L120.2 502.8L114.8 503.4L97.1 508.7L92.6 509.2L90 500.6L90.5 498.9L92.4 499.2L95 497L97.7 486.4L101.7 483.9L106.6 486.7L108.5 488.9L109.6 488.9L111.5 485.7L111.6 479.1L115.1 472.4L128.1 468.5L135.9 464.1L129.8 458.2L127.2 453.8L125.5 449.4L125.2 442.8L119.7 443.3L117.8 448.6L116.3 450.2L114.3 448.2L108.3 452.8L101.2 449.8L98.5 449.7L98.6 446.7L103.3 440.4L103.7 438.4L102.9 436.2L96.9 438.6L97.4 434.5L101.7 431.6L103.8 428L109.2 428.4L116.3 425L118.5 422.5L119.8 422.6L123.3 425.3L126.8 424.8L129.7 415.7L133.8 413L133.8 406.8L136.3 405.3L139.4 401.2L138.8 399.6L140.5 395.4L139.4 390.6L140.9 388.1L140.5 387.4L145.9 381.8L143.8 380.3L143 374.8L144.1 373.5L143.4 372.3L143.9 371.8L145.6 370.7L146.9 371L161.6 367.2L170.5 360.7L173.6 360.5L177 358.3L178.3 358.7L178.3 357.6Z"},"c":"M168.7 565.5L192 565.6L198.2 563.8L201.5 565.3L206.3 564.8L220.4 567.9L223.5 566.5L226.6 567.4L229.5 566.5L235.5 567.5L241.9 565.4L244.4 566.5L246 566.1L248.2 567.6L248.7 571.8L299.2 572.3L302 571.3L305.3 571.8L307.8 573.4L313.8 571.6L314.5 569.3L318.8 572.2L318.4 573L320.2 573.2L322.8 575.1L322.4 573.8L324.2 574.3L323.1 575.1L324.9 575.1L325.1 576.8L329 576.3L329.9 574.2L332.5 577.2L331.7 579.9L334.9 580L336.3 578.5L338.8 580.5L340.6 580.4L341.2 581.4L343.4 579.4L344.5 579.7L345.2 578.1L348.3 578.2L352.6 581.2L352.9 583.2L354.8 584.4L362.4 581.5L374 583.8L382.8 589.5L383.5 591.1L385.4 590.5L386.3 591.7L389.9 592.3L390.4 594.8L392.8 598.4L395.2 595L397.3 595L396.2 588.4L394.5 583.8L392.6 581.4L392.5 579.4L393.5 577.8L393.5 573.1L394.6 570.1L396.5 569.8L397.5 570.7L400 568.6L398.5 567.3L398.9 565.7L395.5 559.9L393.9 553.5L395 549.6L393.9 545.6L394.9 543.5L392.5 543.5L392.1 540.5L394.2 536.5L394 535.1L390.6 529L388.1 528.9L386.6 524.7L384.7 522.8L378.1 522.3L346.2 488.2L341.7 481.5L338.6 474.2L343.1 474.5L347.3 472.8L347.1 472.2L345 471.7L344.2 469.9L342 469.2L340.6 460.2L337 453.9L325.8 447L322.6 443L321.2 435.6L321.8 432.9L319.6 423.3L319.6 414.6L317.8 411.4L313.4 409.5L312.3 408L316.1 402.2L317.4 397.2L316 391.3L318.1 384.5L317.4 377.9L315.7 374.8L312.9 375.7L309.5 375L308.6 372.4L305.5 368.8L306 368L307.3 368.1L307.7 366.2L313.1 360.9L315.3 360.9L322.7 357.3L325.5 354.1L326 350.2L333.8 333.6L339.1 330.1L344.4 316.1L347 313.8L347 309.7L348.9 305.5L357.3 299.7L358.2 298.2L359.8 298L359.1 295.6L365.8 285.4L366.5 276.9L362.6 276.3L360.2 274.5L355.2 259L346.8 241L340 232.4L335 230.7L334.2 227.9L332.1 225.5L329.3 223.6L326.6 223.5L303.5 204.9L302 201L282.5 179.5L285.7 175L291.6 169.1L294.8 162.5L308.2 161.6L325.5 165.4L332 163.4L339 164.3L342.5 162.5L345.4 162.1L348.4 162.2L357.2 165L360.1 164.9L372.7 161.8L362 154.4L360.1 151.6L352.9 145L351.7 140.7L348.6 135.8L344.5 134L344.2 131.7L345.1 128.7L340.7 119.8L341.4 114.3L339.1 109.3L338.4 99.4L339 95.4L340.6 92.8L339.9 91.3L340.4 87.2L344.3 81.2L340.9 74.4L341.2 71.2L342.3 70.9L341.6 69.8L343 68L341.4 64.4L339.6 63L339.5 61.7L340.6 60.4L339.8 58.6L341.5 58.1L339.9 56L339.9 52.2L337.9 50.9L335.5 51.8L332 48.6L332.7 47.2L332 45.8L332.5 39.5L330.9 33.2L329.5 32.7L330.2 30.7L327.9 23.2L325.3 23.5L323.5 21L322.4 22.4L321.8 21.6L322.2 19L319.9 19.1L317.5 16.9L315.2 17.6L314.9 16.3L314.2 16.5L313.9 13.8L310.8 10.9L311.6 5.9L307.1 0L288.7 0.2L294.6 28L295.2 37.2L310.6 38.9L312.1 39.7L312.1 41.5L314.5 43.2L313.8 44L317.1 47L319.2 46.5L320.1 47.3L318.4 50.1L317.7 54.4L316.7 55L317.9 59.2L316 68L313.5 71.8L317.6 76L317.4 80.8L316.2 83L304.5 88.9L299.8 93.2L297.4 93.8L293.9 96.5L291.7 96.6L284.4 94.5L278.8 100.3L276 105.4L272.6 108.1L272.1 112.6L261.4 128.8L256 153.3L252.1 156.1L246.3 157.2L245.4 159L246.2 162.7L244.5 168.1L247.1 171.7L243.6 185.3L232.5 188.9L229.7 191.9L225.9 193.9L225.5 194.9L227.3 195.3L227.8 196.3L228.1 200L224.2 208.6L224.5 212.7L222.8 224.8L221.6 226.3L218.3 226.8L215.8 231.6L210.5 234.4L206.6 233.4L203.5 234.7L200.6 234.2L202.5 240.1L198.7 243.9L195.6 243.7L193.3 245.9L193.8 255.8L191 261.2L191.5 268.1L182.5 280.8L182.6 288.3L167.8 304.7L170.1 305.8L174.7 311.8L174.9 314.3L171.6 314.7L168 318.6L165.5 318.9L158.7 324.9L157.5 327.7L159 329.7L159.1 332.1L157.3 337L156 338.7L151.2 340.9L149.8 346L146.2 347.9L136.9 348.3L134.6 347.3L132.7 340.8L132.5 334.1L131.5 332L129.7 330.6L124.9 329.7L123.2 328.1L120.8 321.3L109.9 316.2L108.9 315.4L107.7 311.6L106.3 315L105.5 321L103.6 323L103.4 325L88.6 324.8L86.9 322.9L86.2 319L85.1 318L71.1 329.6L69.9 330.1L66.7 329.2L65.7 330.3L61.7 343L57 343.8L54.2 347.6L49.2 350L47.7 353L43.4 354.4L39.9 360.2L32.8 366L25.4 373.7L24.8 376.3L21.6 375.8L17.7 379.7L18.8 382.5L16.3 386.3L20.7 392L17.6 397.4L17.9 400.5L16.1 405.2L16.7 407.7L15.3 414.8L12.6 416.7L6.9 427.5L5 429.4L5.6 432L3.8 433.4L3.5 438.7L0.4 441.9L1.1 443.9L2.4 443.4L1.1 445.9L0.3 445.8L0.3 447.9L2.2 449L3.4 447.3L4.6 447.6L3.1 449.5L3.7 449.8L11.3 448.7L11 447.3L9.4 446.2L7.3 439.7L6.9 438.2L7.8 436.9L8.1 439L11.4 445.1L13.7 446.6L15.3 447.2L16 445.9L15.2 444.1L18.8 447L17.4 441.9L20.6 444.8L20.5 448.2L22.4 446.6L20.2 451.4L21.5 458.9L25.2 464.2L24.2 470.3L32.1 474.6L35.9 474.6L36.6 475.1L36.6 477.4L38.7 477.6L41.4 474.2L42.6 473.9L41.4 477.4L42 479.2L46.1 480.6L49.8 480.3L50.5 480L49.1 478.7L49.4 476.4L47.6 475.1L48 474.2L49.1 473.9L52.6 477.1L53.4 476.1L50.9 472.4L49.1 471.3L50.6 469.7L51.9 470.3L51.6 471.5L53 473.7L54.1 474.2L54.8 473.5L54.7 474.7L55.8 474.9L58.3 473.9L61.9 469.6L62.2 470.6L64.9 468.4L64.6 469.6L63 470.3L60.8 473.8L58.9 475.1L57.8 477.6L60.2 478.7L65.4 477.8L65.4 478.9L62.8 479.1L60.8 480.3L61.2 481.3L64.8 482.8L64 482.8L64.4 485L61.5 482.8L61 484.1L59.9 483.9L58 482.1L56.3 485.5L57.4 487.6L60.1 488.6L56.6 488.2L54.1 485L59 494.7L58.2 495.1L58.2 496.5L62.4 496.5L66.6 494.5L68.3 495L65.7 495.5L61.5 498.8L59 499.7L66.3 505L71.8 513L74 513.7L72.5 514.7L73.5 516L75.3 525.3L72.6 529.6L71.3 534.1L71.1 540.8L68.4 550.8L68.2 560.5L67.2 562.4L67.8 566.4L69.7 568.3L77.2 571.6L146.3 571.6L148 566.4L147.8 564.5L163.7 563.4Z"};
/* ---------- la langue : le français est la base ; l'anglais est écrit juste à côté, pour que rien ne se perde ---------- */
const EN = document.documentElement.lang === "en", tr = (fr, en) => (EN ? en : fr);
const PAGE_EN = {
  "Louez une voiture à Douala": "Rent a car in Douala", "Voitures": "Cars", "Chauffeur": "Driver", "Mariage": "Wedding", "Questions": "Questions", "Menu": "Menu", "Retour": "Back", "Sections": "Sections",
  "Pour quelques heures ou plusieurs jours, avec ou sans chauffeur.": "For a few hours or several days, with or without a driver.",
  "Les voitures": "The cars", "Voiture précédente": "Previous car", "Voiture suivante": "Next car", "Détails": "Details", "par jour": "a day", "Voir les 12": "See all 12", "Réserver": "Book", "Continuer": "Continue",
  "Choisissez votre voiture": "Choose your car", "C’est pour quoi ?": "What is it for?", "Filtres": "Filters",
  "En trois gestes": "In three steps", "Pas envie de conduire ?": "Rather not drive?", "Un chauffeur prend le volant, pour 15 000 FCFA de plus par jour.": "A driver takes the wheel, for 15,000 FCFA more a day.", "Avec un chauffeur": "With a driver",
  "Un mariage ? Voici le cortège.": "A wedding? Here is the convoy.", "Pour les mariés, la famille et les invités.": "For the couple, the family and the guests.", "Voir les voitures de mariage": "See the wedding cars",
  "Partout au Cameroun": "Anywhere in Cameroon", "Touchez votre région. L’agence confirme la route avec vous.": "Touch your region. The agency confirms the road with you.", "Les dix régions": "The ten regions", "Carte des dix régions du Cameroun": "Map of the ten regions of Cameroon",
  "Vos questions": "Your questions", "Combien ça coûte ?": "How much is it?", "De 30 000 à 150 000 FCFA par jour, selon la voiture. Un chauffeur : 15 000 de plus par jour. Vous voyez le total avant d’envoyer.": "From 30,000 to 150,000 FCFA a day, depending on the car. A driver: 15,000 more a day. You see the total before you send.",
  "Automatique ou manuelle ?": "Automatic or manual?", "Les 12 voitures de cette page sont automatiques. Vous préférez une manuelle ? Touchez « Manuelle » dans la liste, nous la demandons à l’agence.": "The 12 cars on this page are automatic. Would you rather have a manual? Touch “Manual” in the list and we ask the agency.",
  "Je peux louer quelques heures ?": "Can I rent for a few hours?", "Oui. Touchez « Heures », puis le jour et le nombre d’heures.": "Yes. Touch “Hours”, then the day and the number of hours.",
  "Je suis dans une autre ville, c’est possible ?": "I am in another town. Is it possible?", "Dites où vous êtes, dans les dix régions. L’agence vous dit si elle peut amener la voiture, et le prix de la route.": "Say where you are, in any of the ten regions. The agency tells you if it can bring the car, and the price of the road.",
  "Quand est-ce que je paie ?": "When do I pay?", "Rien ne se paie sur cette page. Vous envoyez une demande, l’agence confirme, puis vous réglez avec elle.": "Nothing is paid on this page. You send a request, the agency confirms, then you pay the agency.",
  "Quels papiers, quelle caution ?": "Which papers, which deposit?", "L’agence vous donne la liste et le montant sur WhatsApp, avant de confirmer. Si vous conduisez, gardez votre permis prêt.": "The agency gives you the list and the amount on WhatsApp, before confirming. If you drive, keep your licence ready.",
  "Vous venez à l’aéroport ?": "Do you come to the airport?", "Oui, à Douala. Donnez l’heure du vol à l’agence sur WhatsApp.": "Yes, in Douala. Give the agency your flight time on WhatsApp.", "Une autre question ?": "Another question?",
  "Quand tu aimes le confort, tu choisis Yamoo Drive.": "When you love comfort, you choose Yamoo Drive.", "Les 12 voitures": "The 12 cars", "Pour un mariage": "For a wedding", "Assistance": "Assistance", "La carte": "The map", "Conditions": "Terms", "Contact": "Contact", "TikTok, @yamoo.drive": "TikTok, @yamoo.drive",
  "Proposition non officielle de Pius-coder, tiekMoi. Prix d’exemple.": "Unofficial proposal by Pius-coder, tiekMoi. Sample prices.", "Crédits": "Credits", "Fermer": "Close", "Discussion": "Conversation", "La voix est écrite par votre navigateur (Google ou Apple).": "Your voice is written down by your browser (Google or Apple).", "Écrivez ou parlez": "Write or speak", "Votre message": "Your message", "Parler": "Speak",
  "Combien de temps ?": "How long?", "Où êtes-vous ?": "Where are you?", "Le reçu": "The receipt", "C’est prêt !": "It’s ready!", "Envoyer sur WhatsApp": "Send on WhatsApp", "Tout effacer": "Clear all",
  "Une demande, pas encore une réservation.": "A request, not a booking yet.", "Rien n’est réservé tant que l’agence n’a pas répondu sur WhatsApp.": "Nothing is booked until the agency has answered on WhatsApp.",
  "Les prix.": "Prices.", "Ce sont des exemples, comme les fiches des voitures. L’agence donne le prix final avant de confirmer.": "They are examples, like the car details. The agency gives the final price before confirming.",
  "Papiers, caution, carburant, assurance, annulation.": "Papers, deposit, fuel, insurance, cancellation.", "L’agence vous donne ses règles sur WhatsApp, avant de confirmer.": "The agency gives you its rules on WhatsApp, before confirming.",
  "Vos données.": "Your data.", "Cette page retient seulement votre langue, sur votre téléphone. Votre demande part par WhatsApp, quand vous touchez le bouton. Pendant l’essai, elle arrive chez Pius-coder, pas encore à l’agence. L’assistance répond depuis votre téléphone : vos messages ne sont envoyés à personne. Si vous parlez, votre voix est écrite par votre navigateur (Google ou Apple).": "This page only remembers your language, on your phone. Your request leaves by WhatsApp, when you touch the button. During the trial it goes to Pius-coder, not yet to the agency. The assistance answers from your phone: your messages are sent to nobody. If you speak, your voice is written down by your browser (Google or Apple).",
  "Qui a fait cette page.": "Who made this page.", "Pius-coder, de tiekMoi, à titre d’exemple. Ce n’est pas encore le site officiel de Yamoo Drive.": "Pius-coder, from tiekMoi, as an example. It is not the official Yamoo Drive site yet.",
};
const Langue = {
  manque: [],
  /* Les mots écrits dans la page : chaque phrase connue change ; une phrase oubliée est notée, l'essai la trouve. */
  dit(x) {
    const k = x.trim().replace(/\s+/g, " "); if (!/\p{L}{2}/u.test(k)) return x; if (k in PAGE_EN) return x.replace(x.trim(), () => PAGE_EN[k]);
    if (!/^(Yamoo( Drive)?|Logpom, Douala)$/.test(k)) this.manque.push(k); return x;
  },
  page() {
    $$("[data-langue]").forEach((b) => { b.textContent = b.dataset.langue === "long" ? tr("English", "Français") : tr("EN", "FR"); b.lang = tr("en", "fr"); b.setAttribute("aria-label", tr("English", "Français")); b.onclick = () => { tac(); this.change(); }; });
    if (!EN) return; document.title = "Yamoo Drive, unofficial proposal";
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, (n) => (n.parentNode.closest("script, style, svg, .credits, [data-langue]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)); while (w.nextNode()) w.currentNode.data = this.dit(w.currentNode.data);
    $$("[aria-label]:not([data-langue]), [placeholder]").forEach((e) => ["aria-label", "placeholder"].forEach((a) => { if (e.hasAttribute(a)) e.setAttribute(a, this.dit(e.getAttribute(a))); })); document.documentElement.classList.add("lue");
  },
  /* On change de langue sans rien perdre : la voiture, les jours, la ville et l'endroit de la page reviennent. */
  change() {
    const l = tr("en", "fr"), u = new URL(location.href); try { localStorage.setItem("langue", l); sessionStorage.setItem("retour", JSON.stringify({ t: Date.now(), S, su: [...Chat.su], y: Vue.v === "accueil" ? scrollY : Vue.y })); } catch { /* mémoire fermée */ }
    if (EN) u.searchParams.delete("lang"); else u.searchParams.set("lang", "en"); location.replace(u);
  },
  reprend() { try { const r = JSON.parse(sessionStorage.getItem("retour")); sessionStorage.setItem("retour", "null"); if (!r || Date.now() - r.t > 20000) return null; Object.assign(S, r.S); r.su.forEach((x) => Chat.su.add(x)); return r; } catch { return null; } },
};

/* Prix relevés sur une démonstration publique, à confirmer par Yamoo Drive. */
const AUTOS = [
  ["camry", "Camry", "Toyota Camry", 30000, 5, "Berline"],
  ["x50", "X50", "Jetour X50", 35000, 5, "SUV"],
  ["highlander", "Highlander", "Toyota Highlander", 40000, 7, "SUV"],
  ["x70", "X70 Plus", "Jetour X70 Plus", 40000, 7, "SUV"],
  ["dashing", "Dashing", "Jetour Dashing", 45000, 5, "SUV"],
  ["ml", "ML 350", "Mercedes ML 350", 50000, 5, "SUV"],
  ["x90", "X90 Plus", "Jetour X90 Plus", 50000, 7, "SUV"],
  ["t1", "T1", "Jetour T1", 55000, 5, "4x4"],
  ["t2", "T2", "Jetour T2", 60000, 5, "4x4"],
  ["gxr", "GXR", "Land Cruiser GXR", 80000, 7, "4x4"],
  ["prado", "Prado", "Land Cruiser Prado", 90000, 7, "4x4"],
  ["lc300", "LC300", "Land Cruiser LC300", 150000, 7, "4x4"],
].map(([id, nom, plein, prix, places, genre]) => ({ id, nom, plein, prix, places, genre }));
const CHAUFFEUR = 15000, MAX = 30, MAXH = 12;

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const borne = (v, a, b) => Math.max(a, Math.min(b, v));
const nb = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, tr("\u202f", ","));
const fcfa = (n) => nb(n) + "\u00a0FCFA";
const tac = (ms = 8) => { try { navigator.vibrate?.(ms); } catch { /* pas de vibreur */ } };
const el = (t, a = {}, h = "") => { const e = document.createElement(t); for (const k in a) e.setAttribute(k, a[k]); e.innerHTML = h; return e; };

/* ---------- l'ambiance : haut de carte, bas de carte, nom, ton, lueur derrière la voiture ---------- */
const TONS = {
  camry: ["#ebeced", "#cfd3d7", "#161718"], x50: ["#e3edf1", "#bfd2da", "#12303b"], highlander: ["#f3f3f1", "#dcdbd7", "#161616"],
  x70: ["#8d0c1c", "#26030a", "#ee4357", "rouge", [255, 74, 92, 0.42]], dashing: ["#cfcfcd", "#9c9c99", "#111111"], ml: ["#f1eadf", "#d6c9b5", "#2d2216"],
  x90: ["#dfe6ee", "#aebfd2", "#152436"], t1: ["#e9e8e4", "#c6c5be", "#1b1b18"], t2: ["#f1f1f0", "#dfdedc", "#161616"],
  gxr: ["#2b2824", "#0d0c0a", "#ecd6a6", "nuit", [236, 206, 150, 0.42]], prado: ["#4a3414", "#120b03", "#f0cf8c", "nuit", [246, 190, 92, 0.42]], lc300: ["#2f2a20", "#060504", "#f2dba6", "nuit", [240, 214, 160, 0.34]],
};
/* Où sont les phares sur chaque photo, en pour cent. */
const PHARES = { camry: [[56, 63]], x50: [[70, 47]], highlander: [[59, 50], [96, 45]], x70: [[65, 44]], dashing: [[48, 63], [93, 41]], ml: [[66, 54], [96, 47]], x90: [[83, 46]], t1: [[75, 47]], t2: [[56, 50], [95, 45]], gxr: [[60, 47], [96, 38]], prado: [[63, 44]], lc300: [[69, 43], [97, 41]] };
const lisHex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mele = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const teinte = (c) => `rgb(${c.slice(0, 3).map(Math.round).join(" ")}${c.length > 3 ? ` / ${c[3].toFixed(3)}` : ""})`;
const sombre = matchMedia("(prefers-color-scheme: dark)");
const Ton = {
  lis() {
    this.l = AUTOS.map((a) => {
      const [h, b, n, ton = "clair", lueur = [255, 255, 255, 0]] = TONS[a.id], nuit = sombre.matches && ton === "clair";
      return { ton, c: nuit ? [mele(lisHex(h), [28, 28, 27], 0.9), mele(lisHex(b), [12, 12, 11], 0.92), [244, 244, 243], lueur] : [lisHex(h), lisHex(b), lisHex(n), lueur] };
    });
  },
  fond: (i) => `linear-gradient(180deg, ${teinte(Ton.l[i].c[0])}, ${teinte(Ton.l[i].c[1])})`,
  /* La couleur suit le doigt ; la nuit, elle, tombe quand la grande voiture arrive au centre. */
  peint(x) {
    x = borne(x, 0, AUTOS.length - 1); const i = Math.floor(x), k = x - i, t = k * k * (3 - 2 * k), A = this.l[i].c, B = this.l[Math.min(i + 1, AUTOS.length - 1)].c, s = Scene.boite.style;
    ["--c1", "--c2", "--nom", "--lueur"].forEach((v, j) => s.setProperty(v, teinte(mele(A[j], B[j], t))));
    const ton = this.l[Math.round(x)].ton, R = document.documentElement;
    if (R.dataset.ton !== ton) { R.dataset.ton = ton; $("[name=theme-color]").content = ton === "nuit" ? "#0b0a09" : sombre.matches ? "#111111" : "#ffffff"; }
  },
};

/* ---------- l'état : une voiture, un départ, un retour, qui conduit ---------- */
const J0 = new Date(); J0.setHours(12, 0, 0, 0);
const jour = (i) => { const d = new Date(J0); d.setDate(d.getDate() + i); return d; };
const F = (o) => new Intl.DateTimeFormat(tr("fr-FR", "en-GB"), o);
const fs = F({ weekday: "short" }), fj = F({ day: "numeric" }), fm = F({ month: "short" }), fL = F({ weekday: "long", day: "numeric", month: "long" });
/* n : combien de jours. h : combien d'heures, ou 0 quand on loue en jours. */
const S = { auto: 8, a: 1, n: 1, h: 0, chauffeur: false, nom: "", occasion: null, note: "", pers: 0, budget: 0, par: "total", ville: "Douala", region: "CM-LT", manuelle: false };
const VILLES = { kribi: "Kribi", limbe: "Limbé", buea: "Buéa", edea: "Édéa", yaounde: "Yaoundé", bafoussam: "Bafoussam" };
const pl = (n, mot) => `${n}\u00a0${mot}${n > 1 ? "s" : ""}`;
/* L'heure vaut un huitième de la journée, arrondi aux 500 du dessus, et ne dépasse jamais le prix du jour : un exemple, à fixer par l'agence. */
const aLheure = (prix) => Math.ceil(prix / 8 / 500) * 500;
const prixChauffeur = () => (S.h ? Math.min(CHAUFFEUR, S.h * 2000) : CHAUFFEUR * S.n);
const lignes = (i = S.auto) => { const p = AUTOS[i]; return [[p.plein, S.h ? Math.min(p.prix, S.h * aLheure(p.prix)) : p.prix * S.n], S.chauffeur && [tr("Chauffeur", "Driver"), prixChauffeur()]].filter(Boolean); };
const total = (i) => lignes(i).reduce((s, l) => s + l[1], 0);
const nJours = () => (S.h ? pl(S.h, tr("heure", "hour")) : pl(S.n, tr("jour", "day")));
const T = { voiture: () => AUTOS[S.auto].plein, nom: () => AUTOS[S.auto].nom };
const RL = { prix: () => fcfa(AUTOS[S.auto].prix), total: () => fcfa(total()) };
const quand = () => { const d = (i) => fL.format(jour(i)), a = d(S.a); return S.h ? tr(`Le ${a}, pendant ${nJours()}`, `On ${a}, for ${nJours()}`) : S.n === 1 ? tr(`Le ${a}`, `On ${a}`) : tr(`Du ${a} au ${d(S.a + S.n - 1)}`, `From ${a} to ${d(S.a + S.n - 1)}`); };
const OCCASIONS = { mariage: tr("un mariage", "a wedding"), ceremonie: tr("une cérémonie", "a ceremony"), affaires: tr("les affaires", "work"), voyage: tr("un voyage", "a trip"), village: tr("aller au village", "a trip to the village") };
const MANUELLE = () => tr("Boîte manuelle, si vous en avez une", "Manual gearbox, if you have one");
/* Loin de Douala, le prix de la route n'est pas inventé : on le demande. */
const dOu = () => { const r = REGIONS[S.region], v = r && nu(r.ville) !== nu(S.ville) ? ` (${r.nom})` : ""; return S.ville === "Douala" ? tr("Je suis à Douala", "I am in Douala") : tr(`Je suis à ${S.ville}${v}. Dites-moi le prix de la route`, `I am in ${S.ville}${v}. Tell me the price of the road`); };
/* Le récapitulatif, en message : une ligne par chose, comme les commandes de tiekMoi. */
const message = () => [
  tr("Bonjour Yamoo Drive,", "Hello Yamoo Drive,"), `${tr("Je voudrais louer", "I would like to rent")}${S.occasion ? ` ${tr("pour", "for")} ${OCCASIONS[S.occasion]}` : ""}${tr(" :", ":")}`,
  ...lignes().map(([n, p]) => `• ${n}, ${nJours()}${tr(" :", ":")} ${fcfa(p)}`), S.chauffeur ? "" : tr("• Sans chauffeur", "• No driver"),
  quand(), dOu(), S.manuelle ? MANUELLE() : "", S.note ? `${tr("Précision :", "Note:")} ${S.note}` : "",
  `${tr("Total indicatif :", "Estimated total:")} ${fcfa(total())}`, tr("Elle est disponible ?", "Is it available?"), S.nom,
].filter(Boolean).join("\n");

/* Un nombre dont seuls les chiffres qui changent bougent. */
function roule(e, txt) {
  if (e.dataset.v === txt) return;
  const avant = [...(e.dataset.v ?? "")].reverse(); e.dataset.v = txt;
  e.innerHTML = `<span class="lu">${txt}</span><span aria-hidden="true">${[...txt].reverse().map((c, i) => `<span class="c${avant.length && avant[i] !== c ? " n" : ""}">${c}</span>`).reverse().join("")}</span>`;
}
let pret = false;
const suivis = [];
function met(p) {
  const avant = { ...S }; Object.assign(S, p);
  $$("[data-t]").forEach((e) => {
    const v = T[e.dataset.t](); if (e.textContent === v) return; e.textContent = v; e.hidden = !v;
    if (pret && !calme && !e.closest("dialog") && v.trim().length > 3) e.animate([{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 320, easing: "cubic-bezier(.2,0,0,1)" });
  });
  $$("[data-r]").forEach((e) => roule(e, RL[e.dataset.r]()));
  suivis.forEach((f) => f(avant));
}

/* ---------- les motifs du ndop, relevés pour tiekMoi : au trait fin, à des endroits précis ---------- */
const plein = 'fill="currentColor" stroke="none"', r1 = (v) => Math.round(v * 10) / 10;
const rayons = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), p = (r, w) => `${r1(x * r - y * w)} ${r1(y * r + x * w)}`; return `M${p(7, 1)}L${p(22, 3.2)}L${p(22, -3.2)}L${p(7, -1)}Z`; }).join("");
const MOTIFS = {
  roue: `<circle r="26"/><path d="${rayons}" ${plein}/><circle r="4.5" ${plein}/>`,
  croix: '<circle r="26"/><path d="M0-26V26M-26 0H26"/><path d="M6-20Q20-20 20-6M-6-20Q-20-20-20-6M6 20Q20 20 20 6M-6 20Q-20 20-20 6"/>',
  losange: `<path d="M0-31L17 0L0 31L-17 0Z"/><path d="M0-21L10 0L0 21L-10 0Z"/><path d="M0-12C3-4 3 4 0 12C-3 4-3-4 0-12Z" ${plein}/>`,
  spirale: '<path d="M-27-27H27V27H-20V-20H20V20H-13V-13H13V13H-6V-6H6"/>',
  points: `<g ${plein}>${[-18, 0, 18].flatMap((y) => [-18, 0, 18].map((x) => `<circle cx="${x}" cy="${y}" r="3.6"/>`)).join("")}</g>`,
  etoile: `<path d="M0-26V26M-26 0H26M-18-18L18 18M18-18L-18 18"/><path d="M0-8L8 0L0 8L-8 0Z" ${plein}/>`,
  dents: `<path d="M-32-13H32M-32 13H32"/><path d="M-32 11L-24-11L-16 11ZM-16 11L-8-11L0 11ZM0 11L8-11L16 11ZM16 11L24-11L32 11Z" ${plein}/>`,
};
const motif = (n) => `<svg class="motif" viewBox="-36 -36 72 72" aria-hidden="true">${MOTIFS[n]}</svg>`;
const JOUR = ["losange", "roue", "etoile", "spirale", "croix", "dents", "points"];
const couture = (n) => `<span class="couture" aria-hidden="true"><i></i>${motif(n)}<i></i></span>`;

/* ---------- la scène : un ressort que le doigt peut reprendre à tout moment ---------- */
const Scene = {
  x: 0, v: 0, t: 0, doigt: false, raf: 0, k: 170, c: 23,
  init() {
    this.boite = $(".scene"); this.piste = $(".piste"); this.noms = $(".noms");
    this.autos = AUTOS.map((a, i) => { const d = el("div", { class: "auto" }, `<img alt="" draggable="false">${TONS[a.id][3] ? '<i class="reflet"></i>' : ""}${PHARES[a.id].map(([x, y], j) => `<i class="phare${j ? " loin" : ""}" style="left:${x}%;top:${y}%"></i>`).join("")}`); if (TONS[a.id][3]) d.style.setProperty("--reste", 0.42); this.piste.append(d); return d; });
    this.mots = AUTOS.map((a) => { const s = el("span", {}, a.nom); this.noms.append(s); return s; });
    const teint = () => { Ton.lis(); this.mots.forEach((m, i) => { const nuit = Ton.l[i].ton === "nuit"; m.classList.toggle("dore", nuit); m.style.color = nuit ? "" : teinte(Ton.l[i].c[2]); }); }; teint(); sombre.addEventListener("change", () => { teint(); this.dessine(); });
    this.x = this.t = S.auto; this.carte = $(".carte");
    /* Trois motifs pâles dans le coin de la carte : ils roulent quand la voiture roule. */
    $(".coin").innerHTML = [["roue", 20, 20, 1.15], ["losange", 58, 16, 0.85], ["spirale", 22, 60, 0.8]].map(([m, x, y, k]) => `<span style="right:${x - 20}%;top:${y - 20}%;scale:${k}">${motif(m)}</span>`).join("");
    this.roues = $$(".coin .motif"); $(".reperes").innerHTML = "<i></i>".repeat(AUTOS.length); this.rep = [...$(".reperes").children];
    new ResizeObserver(() => this.mesure()).observe(this.boite);
    this.boite.addEventListener("pointerdown", (e) => this.prend(e));
    $(".fleche.g").onclick = () => this.va(-1); $(".fleche.d").onclick = () => this.va(1);
    addEventListener("keydown", (e) => { if ($("dialog[open]") || e.target.closest?.("input, .aide, .temps") || Chat.ouvert) return; if (e.key === "ArrowLeft") this.va(-1); if (e.key === "ArrowRight") this.va(1); });
    suivis.push(() => { if (!this.doigt) this.t = S.auto; $(".fleche.g").disabled = S.auto === 0; $(".fleche.d").disabled = S.auto === AUTOS.length - 1; this.charge(); this.regle(); this.anime(); });
    this.boite.addEventListener("click", (e) => { if (!e.target.closest(".fleche, .detail") && !this.glisse) this.brille(S.auto); });
  },
  /* Une grande voiture pèse : elle arrive plus lentement et se pose sans rebond. La rouge est nerveuse. */
  regle(doux) { const t = Ton.l[S.auto].ton; [this.k, this.c] = doux ? [44, 12.6] : t === "nuit" ? [105, 20.5] : t === "rouge" ? [230, 21] : [170, 23]; },
  brille(i) { const a = this.autos[i]; this.autos.forEach((b) => b.classList.remove("brille")); void a.offsetWidth; a.classList.add("brille"); this.vue = i; if (Ton.l[i].ton === "nuit") tac([14, 60, 14]); },
  va(n) { const i = borne(S.auto + n, 0, AUTOS.length - 1); if (i !== S.auto) { tac(); met({ auto: i }); } },
  /* Les photos arrivent autour de la voiture choisie, puis les autres. */
  charge(tout) { AUTOS.forEach((a, i) => { const m = this.autos[i].firstChild; if (!m.src && (tout || Math.abs(i - Math.round(this.t)) < 3)) { m.src = IMG[a.id]; const r = $(".reflet", this.autos[i]); if (r) r.style.maskImage = r.style.webkitMaskImage = `url("${IMG[a.id]}")`; } }); },
  mesure() {
    const W = this.W = this.boite.clientWidth, H = this.boite.clientHeight; if (!W) return;
    const large = innerWidth >= 900, haut = this.carte.offsetTop, bas = H * (large ? 0.17 : 0.13), C = this.carte.offsetWidth, ctx = (this.ctx ??= document.createElement("canvas").getContext("2d")); ctx.font = '560 100px "Mona Sans Variable"';
    this.pas = W * (large ? 1.02 : 0.8);
    this.autos.forEach((c, i) => {
      const asp = DIM[AUTOS[i].id], w = Math.min(W * (large ? 0.8 : 0.91), (H - bas - (large ? 70 : haut + 8)) * 0.8 * asp, 860), h = w / asp; c.style.width = w + "px"; c.style.marginLeft = -w / 2 + "px";
      const l = (ctx.measureText(AUTOS[i].nom).width / 100) * 0.925, f = Math.min((C * 0.88) / l, H * 0.36, 300), m = this.mots[i]; m.style.fontSize = f + "px"; m.style.top = Math.max(haut + (H < 300 ? 3 : -8), H - bas - h - f * 0.62) + "px";
    });
    this.dessine();
  },
  recule(f, de) {
    if (de) { this.x = this.t = S.auto; this.v = 0; } const a = this.autos[S.auto], u = de ?? a.getBoundingClientRect(); f(); this.mesure(); if (calme || !u.width) return; const v = a.getBoundingClientRect(), b = this.boite, q = b.getBoundingClientRect(), loin = (r) => r.bottom < 0 || r.top > innerHeight;
    if (loin(v)) return; if (loin(u)) return void b.animate([{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], { duration: 420, easing: "cubic-bezier(.2,0,0,1)" }); b.style.transformOrigin = `${v.left + v.width / 2 - q.left}px ${v.top + v.height / 2 - q.top}px`;
    b.animate([{ translate: `${u.left + u.width / 2 - v.left - v.width / 2}px ${u.top + u.height / 2 - v.top - v.height / 2}px`, scale: u.width / v.width }, { translate: "0 0", scale: 1 }], { duration: 460, easing: "cubic-bezier(.32,.72,0,1)" });
  },
  prend(e) {
    if (e.button || e.target.closest(".fleche, .detail")) return;
    const x0 = e.clientX, y0 = e.clientY, s0 = this.x, n = AUTOS.length - 1; let lx = x0, lt = e.timeStamp, v = 0, on = false; this.glisse = false;
    const bouge = (m) => {
      if (!on) { if (Math.abs(m.clientX - x0) < 5) return; if (Math.abs(m.clientY - y0) > Math.abs(m.clientX - x0) * 1.4) return fin(); on = this.doigt = this.glisse = true; try { this.boite.setPointerCapture(e.pointerId); } catch { /* doigt déjà levé */ } this.boite.classList.add("prise"); }
      const dt = Math.max(1, m.timeStamp - lt); v = 0.6 * v + 0.4 * ((m.clientX - lx) / dt); lx = m.clientX; lt = m.timeStamp;
      let x = s0 - (m.clientX - x0) / this.pas; if (x < 0) x *= 0.3; if (x > n) x = n + (x - n) * 0.3;
      const vieux = Math.round(borne(this.x, 0, n)); this.v = borne((-v * 1000) / this.pas, -6, 6); this.x = this.t = x;
      if (Math.round(borne(x, 0, n)) !== vieux) tac(5); this.charge(); this.dessine();
    };
    const fin = () => {
      removeEventListener("pointermove", bouge); removeEventListener("pointerup", fin); removeEventListener("pointercancel", fin); this.boite.classList.remove("prise");
      if (!on) return; this.doigt = false;
      const i = borne(Math.round(this.x + borne((-v * 160) / this.pas, -2.4, 2.4)), 0, n); this.v = borne((-v * 1000) / this.pas, -9, 9); met({ auto: i });
    };
    addEventListener("pointermove", bouge); addEventListener("pointerup", fin); addEventListener("pointercancel", fin);
  },
  anime() { if (this.raf || this.doigt) return; let t0 = performance.now(); const b = (t) => { const dt = borne((t - t0) / 1000, 0.001, 0.032); t0 = t; this.raf = !this.doigt && this.avance(dt) ? requestAnimationFrame(b) : 0; }; this.raf = requestAnimationFrame(b); },
  avance(dt) {
    let fini = calme;
    if (!calme) { for (let i = 0; i < 4; i++) { const h = dt / 4; this.v += (-this.k * (this.x - this.t) - this.c * this.v) * h; this.x += this.v * h; } fini = Math.abs(this.x - this.t) < 0.0006 && Math.abs(this.v) < 0.004; }
    if (fini) { this.x = this.t; this.v = 0; } this.dessine(); if (pret && this.vue !== S.auto && Math.abs(this.x - S.auto) < 0.12) this.brille(S.auto); return !fini;
  },
  dessine() {
    const tangue = borne(this.v * -0.5, -2.6, 2.6), ici = Math.round(borne(this.x, 0, AUTOS.length - 1)); Ton.peint(this.x);
    this.roues?.forEach((m, i) => { m.style.rotate = `${(this.x * (i % 2 ? -45 : 90)).toFixed(1)}deg`; }); this.rep?.forEach((r, i) => r.classList.toggle("ici", i === ici));
    this.autos.forEach((c, i) => {
      const d = i - this.x, a = Math.abs(d), vu = a < 1.6, m = this.mots[i]; c.style.visibility = vu ? "" : "hidden";
      if (vu) { c.style.transform = `translate3d(${(d * this.pas).toFixed(1)}px,${(-a * 6).toFixed(1)}px,0) scale(${(1 - Math.min(a, 1.4) * 0.22).toFixed(4)}) rotate(${tangue.toFixed(2)}deg)`; c.style.transformOrigin = "50% 100%"; c.style.opacity = borne(1.2 - a * 0.85, 0, 1); }
      m.style.visibility = a < 0.8 ? "" : "hidden";
      if (a < 0.8) { m.style.transform = `translate(-50%,0) translate3d(${(d * this.W * 0.42).toFixed(1)}px,0,0)`; m.style.opacity = borne(1 - a * 1.5, 0, 1); m.style.filter = a > 0.02 ? `blur(${(a * 14).toFixed(1)}px)` : "none"; }
    });
  },
};

/* ---------- les feuilles ---------- */
$$("[data-ouvre]").forEach((b) => { b.onclick = () => { tac(); Feuille.ouvre(b.dataset.ouvre); }; });
$$("dialog").forEach((f) => {
  $(".x", f).onclick = () => f.close(); f.addEventListener("click", (e) => { if (e.target === f) f.close(); });
  $("header", f).addEventListener("pointerdown", (e) => { if (e.target.closest(".x")) return; const y0 = e.clientY; let d = 0; const m = (q) => { d = Math.max(0, q.clientY - y0); f.style.transition = "none"; f.style.translate = `0 ${d}px`; }, u = () => { removeEventListener("pointermove", m); removeEventListener("pointerup", u); removeEventListener("pointercancel", u); f.style.transition = f.style.translate = ""; if (d > 90) f.close(); }; addEventListener("pointermove", m); addEventListener("pointerup", u); addEventListener("pointercancel", u); });
});
/* ---------- le secours : des règles sans réseau, quand l'IA ne répond pas (même sortie qu'elle) ---------- */
const NOMBRES = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, "quatre-vingts": 80, "quatre-vingt": 80, cent: 100 };
const NB = `(\\d+|${Object.keys(NOMBRES).join("|")})`, val = (s) => NOMBRES[s] ?? Number(s);
const SEMAINE = "dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi", ANNEE = "janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre";
/* Sans accent ni majuscule, mais lettre pour lettre : la place de chaque mot est gardée. */
const plat = (t) => [...t].map((c) => (c.length > 1 ? "  " : c === "’" || c === "`" ? "'" : /\s/.test(c) ? " " : c.normalize("NFD")[0].toLowerCase()[0])).join("");
const NOMS = [
  ["camry", /\b(camry|camri|kamri|kamry)\b/], ["x50", /\bx ?-?(50|cinquante)\b/], ["highlander", /\b(high|hi|ail|ay|haye?) ?-?land(er|eur)?\b/], ["x70", /\bx ?-?(70|soixante[ -]dix)( plus)?\b/],
  ["dashing", /\bd[ae]s?c?h?ing?\b|\bdashine?\b/], ["ml", /\bm\.? ?l\.?( ?350)?\b|\bmercedes\b|\bbenz\b/], ["x90", /\bx ?-?(90|quatre[ -]vingt[ -]dix)( plus)?\b/], ["t1", /\bt ?-?(1|un)\b/], ["t2", /\bt ?-?(2|deux)\b/],
  ["gxr", /\bg ?x ?r\b/], ["prado", /\bprado\b/], ["lc300", /\bl ?c ?-?(300|trois cents?)\b/],
];
const COULEURS = [["rouge", /\b(rouge|bordeaux)s?\b/, ["x70"]], ["noire", /\bnoire?s?\b/, ["dashing", "gxr"]], ["blanche", /\bblan(c|che)s?\b/, ["highlander", "ml", "t2", "lc300"]], ["grise", /\b(grise?s?|argentee?s?)\b/, ["camry", "t1"]], ["bleu ciel", /\bbleue?s? (ciel|clair)e?\b/, ["x50"]], ["bleue", /\bbleue?s?\b(?! (ciel|clair))/, ["x90"]], ["dorée", /\b(doree?s?|beige|sable|jaune)\b/, ["prado"]]];

const vide = () => ({ auto: null, choisit: true, pers: null, budget: null, par: "total", a: null, z: null, nj: null, nh: null, h: null, heure: null, chauffeur: null, lieu: null, ville: null, nom: null, occasion: null, flou: false, reponse: null, question: null, texte: null, rien: false });
function comprend(phrase) {
  const t = ` ${plat(phrase)} `, r = { ...vide(), ou: { auto: [], date: [], chauffeur: [], trajet: [] } }; let designe = false;
  const voit = (re, ou) => { const m = t.match(re); if (m) r.ou[ou].push([m.index, m.index + m[0].length]); return m; };

  /* Qui conduit */
  if (voit(/\bsans (chauffeur|conducteur)\b/, "chauffeur")) r.chauffeur = false;
  else if (voit(/\bje (ne )?(sais pas conduire|conduis pas|peux pas conduire|veux pas conduire|conduirai pas)\b|\bconduise[zs]?[ -]moi\b|\bquelqu'un (qui|pour) condui(t|se|re)\b/, "chauffeur")) r.chauffeur = true;
  else if (voit(/\b(je|moi) (vais |veux |peux )?condui(s|re|rai)\b|\bmoi[ -]memes?\b|\bmoi qui conduis\b/, "chauffeur")) r.chauffeur = false;
  else if (voit(/\b(avec )?(un |le |mon )?(chauffeur|conducteur)\b/, "chauffeur")) r.chauffeur = true;

  /* Quelle voiture : un nom, ou des envies qui se cumulent */
  const rang = (id) => AUTOS.findIndex((a) => a.id === id), nom = NOMS.find(([, re]) => voit(re, "auto"));
  if (nom) { r.auto = rang(nom[0]); designe = true; }
  else {
    let l = AUTOS.map((_, i) => i), m; const oui = [], non = [];
    const trie = (ok, f, mot) => { if (!ok) return; if (!/places|au plus/.test(mot)) designe ||= mot !== "4x4" || /4/.test(ok[0]); const k = l.filter((i) => f(AUTOS[i])); if (k.length) { l = k; oui.push(mot); } else non.push(mot); };
    COULEURS.forEach(([c, re, ids]) => trie(voit(re, "auto"), (a) => ids.includes(a.id), c));
    trie(voit(/\bland ?-?cruisers?\b/, "auto"), (a) => /Cruiser/.test(a.plein), "Land Cruiser"); trie(voit(/\btoyota\b/, "auto"), (a) => /Toyota|Cruiser/.test(a.plein), "Toyota"); trie(voit(/\bjetour\b/, "auto"), (a) => /Jetour/.test(a.plein), "Jetour");
    trie(voit(/\b4 ?[x*] ?4\b|\bquat(re)?[ -]quat(re)?\b|\b(au |le )?village\b|\bbrousse\b|\bla piste\b|\bmauvaises? routes?\b|\btout[ -]terrain\b/, "auto"), (a) => a.genre === "4x4", "4x4"); trie(voit(/\bsuv\b/, "auto"), (a) => a.genre === "SUV", "SUV"); trie(voit(/\bberline\b/, "auto"), (a) => a.genre === "Berline", "berline");
    m = voit(new RegExp(`\\b${NB} ?(places?|personnes?|passagers?|sieges?)\\b`), "auto") ?? voit(new RegExp(`\\b(?:on est|on sera|nous sommes|nous serons|on part a) ${NB}\\b`), "auto");
    const n = m ? val(m[1]) : voit(/\b(en |la |toute la )?famille\b|\bnombreux\b|\bgrande voiture\b/, "auto") ? 7 : 0; trie(n, (a) => a.places >= n, `${n} places`); if (m) r.pers = n;
    const chic = voit(/\b(la )?(plus )?(luxe|luxueu(x|se)|chic|classe|prestige|haut de gamme|belle)\b/, "auto"), fete = voit(/\b(un |le |mon |au )?(mariage|vip|ministre|patron)\b|\b(la |une )(dot|ceremonie)\b/, "auto");
    if (fete) r.occasion = "mariage"; if (/\b(village|brousse|piste|mauvaises? routes?)\b/.test(t)) r.occasion ??= "village"; const peu = voit(/\b(la |le )?(moins cher(e|es)?|pas cher(e|es)?|economique|petit (budget|prix))\b/, "auto");
    m = t.match(new RegExp(`\\b(?:budget|moins de|maximum|max|pas plus de|jusqu'a|en dessous de)(?: de| est de)? (\\d[\\d .]*\\d|${NB})( ?(?:mille|k)\\b)?`)); const b = m ? (NOMBRES[m[1]] ?? Number(m[1].replace(/[ .]/g, ""))) * (m[3] ? 1000 : 1) : 0;
    if (b >= 1000) { r.budget = b; r.par = /\bpar jour\b|\bla journee\b/.test(t) || (b < 100000 && !/\b(jours?|semaines?|total)\b/.test(t)) ? "jour" : "total"; r.ou.auto.push([m.index, m.index + m[0].length]); trie(true, (a) => a.prix <= b, `${nb(b)} au plus`); }
    if (voit(/\b(une autre|la suivante|autre voiture|change de voiture)\b/, "auto")) { r.auto = (S.auto + 1) % AUTOS.length; designe = true; }
    else if (oui.length || non.length || chic || fete || peu) {
      if (chic || peu) designe = true; const haut = chic || fete || (b >= 1000 && !peu); r.auto = haut ? l.at(-1) : l[0];
    }
  }

  if (!designe) r.auto = null;
  /* Où, et à quelle heure */
  const vi = voit(/\b(a |vers |pour |jusqu'a )?(kribi|limbe|buea|edea|yaounde|bafoussam)\b/, "trajet"); if (vi) r.ville = vi[2]; else if (voit(/\b(en ville|dans douala|reste a douala|a douala)\b/, "trajet")) r.ville = "douala"; if (voit(/\b(a |de )?l'aeroport\b/, "trajet")) r.lieu = "Aéroport de Douala";
  const HE = `(\\d{1,2}|midi) ?(?:h(?:eures?)?)?`, lh = (s) => (s === "midi" ? 12 : +s), pl = voit(new RegExp(`\\b(?:de |entre )(\\d{1,2}) ?h(?:eures?)? (?:a|et|jusqu'a) ${HE}\\b`), "date"), du = pl ? null : voit(new RegExp(`\\b(?!(?:24|48|72) )${NB} heures?\\b(?! du)`), "date"), dh = pl ? null : voit(/\ba (\d{1,2}) ?h(eures?)?\b/, "date");
  if (pl && lh(pl[2]) > +pl[1]) { r.h = [+pl[1], Math.min(23, lh(pl[2]))]; r.heure = +pl[1]; } else if (du && !(dh && t.indexOf(du[0]) === t.indexOf(dh[1]))) { const d0 = dh ? +dh[1] : 8; r.h = [d0, Math.min(23, d0 + val(du[1]))]; if (dh) r.heure = d0; } else if (dh) r.heure = +dh[1] % 24;

  /* Quels jours */
  const auj = J0.getDay(), proch = (d, mini = 0) => { let k = (d - auj + 7) % 7; while (k < mini) k += 7; return k; };
  /* Le prochain 28, le prochain 2 janvier… jamais avant « mini ». */
  const place = (j, mois, mini = 0) => { j = j.startsWith("premier") ? 1 : parseInt(j, 10); for (let k = 0; k < 26 && j; k++) { const d = new Date(J0.getFullYear(), J0.getMonth() + k, j, 12), i = Math.round((d - J0) / 864e5); if (d.getDate() === j && i >= mini && (!mois || d.getMonth() === ANNEE.split("|").indexOf(mois))) return i; } return null; };
  const JO = "(\\d{1,2}(?:er)?|premier)(?! ?[x*] ?\\d| ?places| ?personnes| ?jours?\\b| ?mille|\\d| \\d{3})", MO = `(?: (${ANNEE}))?`, JS = `(?:(?:${SEMAINE}) )?`;
  let m, d = null;
  if ((m = voit(new RegExp(`\\bdans ${NB} (jour|semaine)s?\\b`), "date"))) r.a = val(m[1]) * (m[2] === "semaine" ? 7 : 1);
  else if (voit(/\bapres[ -]demain\b/, "date")) r.a = 2; else if (voit(/\bdemain\b/, "date")) r.a = 1; else if (voit(/\b(aujourd'hui|maintenant|tout de suite|ce soir|ce matin|cet apres[ -]midi)\b/, "date")) r.a = 0;
  if ((m = voit(new RegExp(`\\b(?:du |de |le |entre le )${JS}${JO}${MO} (?:au|a|jusqu'au|et le) ${JS}${JO}${MO}(?![\\w])`), "date"))) { r.a = place(m[1], m[2] ?? (m[4] && parseInt(m[1], 10) <= parseInt(m[3], 10) ? m[4] : undefined)); if (r.a !== null) r.z = place(m[3], m[4], r.a); }
  else if ((m = voit(new RegExp(`\\b(du |le |au |des le |pour le |jusqu'au )${JS}${JO}${MO}(?![\\w])`), "date"))) { const i = place(m[2], m[3]); if (/au /.test(m[1]) && (r.a !== null || /jusqu/.test(m[1]))) { r.a ??= 0; r.z = i; } else r.a = i; }
  else if (voit(/\bnoel\b/, "date")) r.a ??= place("25", "decembre"); else if (voit(/\b(nouvel an|jour de l'an)\b/, "date")) r.a ??= place("1", "janvier");
  else if (voit(/\b(ce |le |du )?week ?-?ends?\b|\bfin de (la )?semaine\b/, "date")) { const s = auj === 0 ? 6 : proch(6); r.a ??= s; r.z = s + 1; const v = voit(/\bvendredi\b/, "date"), l = voit(/\blundi\b/, "date"); if (v && auj < 6) r.a = Math.max(0, s - 1); if (l) r.z = s + 2; }
  else if (voit(/\bsemaine prochaine\b/, "date")) { r.a = proch(1, 1); r.flou = true; }
  else {
    const js = [...t.matchAll(new RegExp(`\\b(?:du |de |d'|ce |au |a |et |jusqu'a |jusqu'au )?(${SEMAINE})\\b`, "g"))]; js.forEach((q) => r.ou.date.push([q.index, q.index + q[0].length])); const j = js.map((q) => SEMAINE.split("|").indexOf(q[1]));
    if (js.length > 1 && r.a === null) { r.a = proch(j[0], 1); r.z = proch(j.at(-1), r.a + 1); }
    else if (js.length && (r.a !== null || /jusqu/.test(js.at(-1)[0]))) { r.a ??= 0; r.z = proch(j.at(-1), r.a + 1); }
    else if (js.length) r.a = proch(j[0], 1);
  }
  const reste = t.replace(new RegExp(`\\bdans ${NB} (jour|semaine)s?\\b|\\bsemaine prochaine\\b`, "g"), (x) => " ".repeat(x.length)), dure = (re, f) => { const q = d === null && reste.match(re); if (q) { d = f(q); r.ou.date.push([q.index, q.index + q[0].length]); } };
  dure(new RegExp(`\\b${NB} jours?\\b`), (q) => val(q[1])); dure(new RegExp(`\\b${NB} semaines?\\b`), (q) => 7 * val(q[1])); dure(/\b(24|48|72) ?h(eures?)?\b/, (q) => q[1] / 24); dure(/\b(un|1) mois\b/, () => 30); dure(/\b(une|la) journee\b/, () => 1);
  if (d !== null && r.z === null) r.nj = borne(d, 1, MAX); else if (r.a !== null && r.z !== null) r.nj = borne(r.z - r.a + 1, 1, MAX);
  if (r.h) { r.nh = r.h[1] - r.h[0]; r.nj = null; }

  return range(phrase, r);
}
/* Chaque mot reconnu garde sa famille : il s'allume quand la page obéit. */
function range(phrase, r) {
  let p = 1; r.phrase = phrase.split(/(\s+)/).map((w) => { const a = p, z = (p += w.length); return [w, w.trim() ? Object.keys(r.ou).find((k) => r.ou[k].some(([x, y]) => a < y && z > x)) ?? "" : null]; }).filter(([, k]) => k !== null);
  r.rien = ["auto", "pers", "budget", "occasion", "a", "nj", "nh", "chauffeur", "ville", "lieu", "heure", "nom"].every((k) => !r[k] && r[k] !== 0 && r[k] !== false); return r;
}

/* ---------- la vraie IA : elle vit sur le serveur, la page n'a ni clé ni modèle ---------- */
const IA = {
  ok: false,
  /* Sur tiekMoi, pas encore de service : l'assistance suit ses règles, dans le téléphone. */
  branchee: false,
  async etat() { if (this.branchee) try { this.ok = (await (await fetch("api/etat", { signal: AbortSignal.timeout(6000) })).json()).ia === true; } catch { this.ok = false; } $(".note.v").textContent = this.ok ? tr("Lu par l’IA DeepSeek, en Chine. Rien n’est gardé ici.", "Read by the DeepSeek AI, in China. Nothing is kept here.") : tr("La voix est écrite par votre navigateur (Google ou Apple).", PAGE_EN["La voix est écrite par votre navigateur (Google ou Apple)."]); },
  async demande(porte, corps, type, ms) { const q = await fetch(porte, { method: "POST", body: corps, headers: { "Content-Type": type }, signal: AbortSignal.timeout(ms) }); if (!q.ok) { if (q.status === 429) this.ok = false; throw new Error(q.status); } return q.json(); },
  ecoute: (son) => IA.demande("api/voix", son, "audio/wav", 20000).then((d) => d.texte ?? ""),
  /* On envoie la discussion et ce qui est déjà choisi. La réponse est vérifiée par le serveur. */
  async parle(h) {
    const k = Chat.su, d = await this.demande("api/parler", JSON.stringify({ messages: h.slice(-14).map((m) => ({ de: m.de, texte: m.texte.slice(0, 400) })), etat: { langue: tr("fr", "en"), ville: S.ville || undefined, ville_choisie: k.has("lieu"), voiture_en_vue: AUTOS[S.auto].id, voiture_choisie: k.has("voiture"), duree_choisie: k.has("temps"), jour_choisi: k.has("jour"), duree: nJours(), dans_jours: S.a, chauffeur_choisi: k.has("chauffeur"), chauffeur: S.chauffeur, personnes: S.pers || undefined, budget: S.budget || undefined, budget_par: S.budget ? S.par : undefined, occasion: S.occasion ?? undefined, note: S.note || undefined, nom: S.nom || undefined } }), "application/json", 15000);
    const rang = (id) => { const i = AUTOS.findIndex((a) => a.id === id); return i < 0 ? null : i; }, c = d.choix;
    return { texte: d.texte, voitures: d.voitures.map((v) => ({ i: rang(v.id), mot: v.mot })).filter((v) => v.i !== null), montre: d.montre, pistes: d.suggestions, choix: { auto: rang(c.voiture), a: c.a, n: c.nj, h: c.nh, chauffeur: c.chauffeur, nom: c.nom, occasion: c.occasion, note: c.note, ville: c.ville, manuelle: c.manuelle, pers: c.personnes, budget: c.budget, par: c.budget_par } };
  },
};

/* ---------- le micro : on enregistre dans la page, on s'arrête tout seul quand la personne se tait ---------- */
const Micro = {
  possible: () => !!(navigator.mediaDevices?.getUserMedia && (window.AudioContext ?? window.webkitAudioContext)),
  async ouvre(niveau, fini) {
    const C = window.AudioContext ?? window.webkitAudioContext, ctx = this.ctx = new C(); ctx.resume?.();
    const flux = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    if (this.ctx !== ctx) { flux.getTracks().forEach((p) => p.stop()); return; }
    const src = ctx.createMediaStreamSource(flux), noeud = ctx.createScriptProcessor(4096, 1, 1), bouts = [], pas = 4096 / ctx.sampleRate; let fond = 0.02, parle = 0, tait = 0, dure = 0;
    this.ferme = (garde) => { if (this.ctx !== ctx) return; this.ctx = null; noeud.onaudioprocess = null; src.disconnect(); noeud.disconnect(); flux.getTracks().forEach((p) => p.stop()); ctx.close?.(); fini(garde && parle > 0.25 ? this.wav(bouts, ctx.sampleRate) : null); };
    noeud.onaudioprocess = (e) => {
      const x = e.inputBuffer.getChannelData(0); bouts.push(new Float32Array(x)); let s = 0; for (let i = 0; i < x.length; i += 4) s += x[i] * x[i]; const v = Math.sqrt(s / (x.length / 4)); dure += pas;
      if (v < fond) fond = fond * 0.7 + v * 0.3; else fond = Math.min(0.03, fond * 1.01); if (v > Math.max(0.012, fond * 2.6)) { parle += pas; tait = 0; } else tait += pas; niveau(Math.min(1, v * 9));
      if ((parle > 0.25 && tait > 1.5) || (parle <= 0.25 && dure > 7) || dure > 28) this.ferme(true);
    };
    src.connect(noeud); noeud.connect(ctx.destination);
  },
  annule() { const f = this.ferme; if (this.ctx && f) f(false); this.ctx = null; },
  /* 16 kHz, une seule voie, 16 bits : léger en 3G et accepté par l'IA. */
  wav(bouts, taux) {
    const n = bouts.reduce((s, b) => s + b.length, 0), x = new Float32Array(n); let o = 0; bouts.forEach((b) => { x.set(b, o); o += b.length; });
    const k = taux / 16000, m = Math.floor(n / k), d = new DataView(new ArrayBuffer(44 + m * 2)), txt = (p, s) => [...s].forEach((c, i) => d.setUint8(p + i, c.charCodeAt(0)));
    txt(0, "RIFF"); d.setUint32(4, 36 + m * 2, true); txt(8, "WAVEfmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 16000, true); d.setUint32(28, 32000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); txt(36, "data"); d.setUint32(40, m * 2, true);
    for (let i = 0; i < m; i++) { const a = Math.floor(i * k), b = Math.max(a + 1, Math.floor((i + 1) * k)); let s = 0; for (let j = a; j < b; j++) s += x[j] ?? 0; d.setInt16(44 + i * 2, borne(s / (b - a), -1, 1) * 32767, true); }
    return new Blob([d.buffer], { type: "audio/wav" });
  },
};

/* ---------- le doigt et le clavier, surtout sur iPhone : ce qui est derrière ne bouge pas, et rien ne se décale ---------- */
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const Mains = {
  k: false, plein: 0,
  /* Un doigt posé là où rien ne défile ferait glisser la page de derrière : on l'arrête. Deux doigts pour agrandir restent permis. */
  tient(e) {
    const i = e.target; if (e.touches.length > 1 || !e.cancelable || (window.visualViewport?.scale ?? 1) > 1.01 || (i.matches?.("input") && i.selectionStart !== i.selectionEnd)) return;
    const z = i.closest?.(".rouleau, .chat"); if (!z || z.scrollHeight <= z.clientHeight + 1) e.preventDefault();
  },
  /* La réservation tient sur un écran : là, le doigt ne fait jamais défiler la page. L'accueil, lui, défile sans qu'on écoute. */
  garde(oui) { $("main")[oui ? "addEventListener" : "removeEventListener"]("touchmove", this.tient, { passive: false }); },
  /* Le clavier rangé, Safari peut laisser la page plus haut que là où il croit qu'elle est : on la repose à sa place. */
  remet() { const v = window.visualViewport; if (Vue.v === "accueil") return; if (scrollY || (v && v.scale < 1.01 && v.offsetTop > 0)) { scrollTo(0, 1); scrollTo(0, 0); } },
  init() {
    [...$$("dialog"), $(".aide")].forEach((z) => z.addEventListener("touchmove", this.tient, { passive: false }));
    /* Safari pousse toute la page vers le haut quand on touche un champ. On ouvre le clavier nous-mêmes, sans la bouger. */
    if (IOS) {
      let x0 = 0, y0 = 0; document.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      document.addEventListener("touchend", (e) => { const c = e.changedTouches[0], z = e.target.closest?.("input, label, .ecrit"), n = z && (z.matches("input") ? z : $("input", z)); if (!n || n === document.activeElement || Math.hypot(c.clientX - x0, c.clientY - y0) > 10) return; e.preventDefault(); n.focus({ preventScroll: true }); }, { passive: false });
    }
    const v = window.visualViewport, R = document.documentElement; if (!v) return; this.plein = v.height;
    const lit = () => {
      if (v.scale > 1.01) return; const n = document.activeElement?.matches?.("input") ? document.activeElement : null; if (!n && !this.k) this.plein = v.height;
      const k = !!n && Vue.v !== "accueil" && this.plein - v.height > 120, change = k !== this.k; this.k = k; R.style.setProperty("--vh", `${v.height}px`); R.style.setProperty("--vy", `${v.offsetTop}px`); if (!change) return;
      R.classList.toggle("clavier", k); if (!k) { this.remet(); setTimeout(() => this.remet(), 350); return; }
      /* Une seule fois, à l'ouverture : ensuite, le client remonte et relit comme il veut. */
      if (Chat.ouvert && !$("dialog[open]")) Chat.bas(); else { const z = n.closest(".rouleau"); if (z) { const a = n.getBoundingClientRect(), b = z.getBoundingClientRect(); z.scrollTop += a.top - b.top - (b.height - a.height) / 2; } }
    };
    v.addEventListener("resize", lit); v.addEventListener("scroll", lit); document.addEventListener("focusout", () => setTimeout(() => { lit(); this.remet(); }, 60)); addEventListener("orientationchange", () => document.activeElement?.blur?.());
  },
};
/* Pour comprendre un problème sur un vrai téléphone : ajouter ?doigt au lien. Rien n'est envoyé nulle part. */
if (/[?&]doigt\b/.test(location.search)) document.head.append(el("script", { src: "/demo/yamodrive/doigt.js" }));

/* ---------- les outils à toucher : les mêmes sur la page et dans l'assistance ---------- */
const maj = (t) => t[0].toUpperCase() + t.slice(1);
const bout = (mot, f, cl = "") => { const b = el("button", { type: "button", class: cl }, mot); b.onclick = () => { tac(); f(b); }; return b; };

/* Qui reçoit les demandes. Pendant l'essai : Pius-coder. Ensuite, le numéro de l'agence, ici et nulle part ailleurs. */
const WHATSAPP = "237692259415";
/* Combien de temps : une seule question. En jours, on touche le départ et on compte. En heures, on touche le jour et on compte. */
const SEMAINES = 3;
const temps = () => {
  const e = el("div", { class: "temps" }, `<div class="bascule" role="group" aria-label="${tr("En jours ou en heures", "In days or hours")}"></div><div class="pas"></div><div class="cal-rang"></div>`), [bas, pas, rang] = e.children;
  const lun = (J0.getDay() + 6) % 7, long = SEMAINES * 7, der = Math.floor(364 / long), g = el("div", { class: "cal" }), b = el("b", { "aria-live": "polite" }), dit = el("small"), mil = el("div"); mil.append(b, dit);
  let page = 0, vu = S.a, compte = false, neuf = false, cases = [];
  const change = (p) => { Chat.su.add("temps").add("jour"); met(p); };
  const u = [[tr("Jours", "Days"), 0], [tr("Heures", "Hours"), 1]].map(([mot, h]) => { const x = bout(mot, () => { if (!!S.h === !!h) return; compte = neuf = false; change({ h: h ? 4 : 0, n: 1 }); }); bas.append(x); return x; });
  const bouge = (d) => { compte = true; change(S.h ? { h: borne(S.h + d, 1, MAXH) } : { n: borne(S.n + d, 1, MAX) }); if (!calme) b.animate([{ translate: `0 ${d > 0 ? 9 : -9}px`, opacity: 0.2 }, { translate: "0 0", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,0,0,1)" }); };
  const moins = bout("−", () => bouge(-1), "rond"), plus = bout("+", () => bouge(1), "rond"); moins.setAttribute("aria-label", tr("Moins", "Less")); plus.setAttribute("aria-label", tr("Plus", "More")); pas.append(moins, mil, plus);
  /* Premier toucher : le départ. Un second toucher plus loin donne le retour, tant qu'on n'a pas compté avec + et −. */
  const touche = (i) => { if (!S.h && !compte && neuf && i > S.a && i - S.a < MAX) { neuf = false; return change({ n: i - S.a + 1 }); } neuf = true; change({ a: i, ...(compte || S.h ? {} : { n: 1 }) }); };
  const mois = (sens) => { page = borne(page + sens, 0, der); dessine(); if (!calme) g.animate([{ opacity: 0, translate: `${sens * 22}px 0` }, { opacity: 1, translate: "0 0" }], { duration: 320, easing: "cubic-bezier(.2,0,0,1)" }); };
  const avant = bout('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>', () => mois(-1), "tourne"), apres = bout('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>', () => mois(1), "tourne"); avant.setAttribute("aria-label", tr("Semaines d’avant", "Earlier weeks")); apres.setAttribute("aria-label", tr("Semaines d’après", "Later weeks")); rang.append(avant, g, apres);
  const dessine = () => {
    g.replaceChildren(...(EN ? ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] : ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"]).map((x) => el("i", { "aria-hidden": "true" }, x)));
    cases = Array.from({ length: long }, (_, k) => { const i = page * long + k - lun, d = jour(i), c = bout(`<span>${d.getDate()}</span><small>${i === 0 ? tr("auj.", "today") : d.getDate() === 1 || !k ? fm.format(d) : ""}</small><i></i>`, () => touche(i)); c.setAttribute("aria-label", fL.format(d)); c.dataset.j = i; c.disabled = i < 0; g.append(c); return c; });
    avant.disabled = !page; apres.disabled = page === der; pose();
  };
  const pose = () => {
    if (vu !== S.a) { vu = S.a; const p = Math.floor((S.a + lun) / long); if (p !== page) { page = p; return dessine(); } }
    const n = S.h || S.n, k = S.h ? 1 : S.n; b.textContent = nJours(); dit.textContent = k === 1 ? fL.format(jour(S.a)) : `${tr("du ", "")}${fs.format(jour(S.a))} ${fj.format(jour(S.a))} ${tr("au", "to")} ${F({ weekday: "short", day: "numeric", month: "short" }).format(jour(S.a + k - 1))}`; moins.disabled = n === 1; plus.disabled = n === (S.h ? MAXH : MAX);
    u.forEach((x, i) => x.setAttribute("aria-pressed", !!S.h === !!i)); bas.classList.toggle("deux", !!S.h);
    cases.forEach((c) => { const i = c.dataset.j - S.a, la = i >= 0 && i < k; c.classList.toggle("la", la); c.classList.toggle("deb", i === 0); c.classList.toggle("fin", i === k - 1); if (la) c.setAttribute("aria-current", "date"); else c.removeAttribute("aria-current"); const m = la ? JOUR[i % 7] : ""; if ((c.dataset.m ?? "") !== m) { c.dataset.m = m; c.lastChild.innerHTML = m && motif(m); } });
  };
  dessine(); suivis.push(pose); return e;
};

/* La durée en une ligne : un feuillet de calendrier et le compte. On la touche, le tiroir s'ouvre. */
const plage = () => { const D = (i) => F({ day: "numeric", month: "short" }).format(jour(i)), z = S.a + S.n - 1; return S.h || S.n === 1 ? F({ weekday: "short", day: "numeric", month: "short" }).format(jour(S.a)) : jour(S.a).getMonth() === jour(z).getMonth() ? `${tr("du ", "")}${fj.format(jour(S.a))} ${tr("au", "to")} ${D(z)}` : `${tr("du ", "")}${D(S.a)} ${tr("au", "to")} ${D(z)}`; };
const ligneTemps = () => {
  const b = bout(`<span class="feuillet" aria-hidden="true"><i></i><b></b></span><span class="dit"><b>${tr("Quand ?", "When?")}</b><span><em></em></span></span>`, () => Feuille.ouvre("temps"), "ligne"), [mois, num] = $(".feuillet", b).children, em = $("em", b); let vu; b.dataset.ligne = "temps";
  const pose = () => { const n = nJours(), p = plage(); if (vu === n + p) return; vu = n + p; b.setAttribute("aria-label", `${tr("Quand ?", "When?")} ${n}, ${p}`); mois.textContent = fm.format(jour(S.a)); num.textContent = fj.format(jour(S.a)); em.textContent = n; if (pret && !calme) em.parentNode.animate([{ opacity: 0, filter: "blur(5px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 320 }); }; pose(); suivis.push(pose); return b;
};

/* Qui conduit : deux images, le prix dessous. */
const conduite = (choisi, neutre) => {
  const q = el("div", { class: "qui", role: "group", "aria-label": tr("Qui conduit ?", "Who drives?") }); let fait = !neutre;
  const l = [[false, "moi", "t1", tr("Moi", "Me")], [true, "chauffeur", "gxr", tr("Un chauffeur", "A driver")]].map(([v, i, auto, nom]) => { const b = bout(`<span class="case"><span class="coupe-net"><img src="${IMG[i + "-perso"] ?? IMG[auto]}" alt="" draggable="false"></span></span><span class="nom"><b>${nom}</b><small></small></span>`, () => { fait = true; Chat.su.add("chauffeur"); met({ chauffeur: v }); choisi?.(v); }); b.dataset.c = v; q.append(b); return b; });
  const pose = () => l.forEach((b, i) => { b.setAttribute("aria-pressed", fait && S.chauffeur === !!i); $("small", b).textContent = !i ? tr("rien à payer", "nothing to pay") : S.h ? `+${nb(prixChauffeur())} FCFA` : `+${nb(CHAUFFEUR)} ${tr("par jour", "a day")}`; }); suivis.push(pose); pose(); return q;
};

/* ---------- le reçu : il s'imprime à la fin, puis suit chaque changement ---------- */
const Recu = {
  fait() {
    const e = el("div", { class: "recu" }, `<div class="machine"><i class="fente"></i><div class="sortie"><div class="papier"></div></div></div><h2>${tr("C’est à quel nom ?", "What is your name?")}</h2><label class="champ"><input data-nom maxlength="40" placeholder="${tr("Votre nom", "Your name")}" aria-label="${tr("Votre nom", "Your name")}" autocomplete="name" enterkeyhint="done"></label><p class="petit">${tr("Le message pour l’agence :", "The message to the agency:")}</p><p class="moi sms"></p>`);
    this.p = $(".papier", e); this.s = $(".sms", e); const n = this.n = $("[data-nom]", e); n.value = S.nom; n.addEventListener("input", () => met({ nom: n.value.trim() })); n.addEventListener("keydown", (k) => { if (k.key === "Enter") n.blur(); }); this.ecrit();
    if (!calme) { this.p.classList.add("imprime"); for (let i = 0; i < 12; i++) setTimeout(() => e.isConnected && tac(4), 380 + i * 140); } return e;
  },
  ecrit() {
    if (!this.p) return; const t = (tag, txt, cl) => { const e = document.createElement(tag); if (cl) e.className = cl; e.textContent = txt; return e; };
    const tete = el("header", {}, '<svg aria-hidden="true"><use href="#y"/></svg>'); tete.append(t("b", "Yamoo Drive"), t("span", tr("Demande de réservation", "Booking request")));
    const dl = el("dl"); lignes().forEach(([n, v]) => dl.append(t("dt", `${n}, ${nJours()}`), t("dd", nb(v)))); if (!S.chauffeur) dl.append(t("dt", tr("Sans chauffeur", "No driver")), t("dd", "0")); if (S.ville && S.ville !== "Douala") dl.append(t("dt", tr(`La route jusqu’${aVille()}`, `The road to ${S.ville}`)), t("dd", tr("à confirmer", "to confirm")));
    const tot = el("dl", { class: "tot" }); tot.append(t("dt", "Total"), t("dd", fcfa(total())));
    this.p.replaceChildren(tete, el("img", { alt: "", src: IMG[AUTOS[S.auto].id + "-s"] }), el("div", { class: "motifs", "aria-hidden": "true" }, [...JOUR, ...JOUR.slice(0, 3)].map(motif).join("")), dl, tot, t("p", `${quand()}, ${aVille()}.${S.manuelle ? ` ${MANUELLE()}.` : ""}${S.note ? ` ${S.note}.` : ""}${S.nom ? ` ${tr("Au nom de", "For")} ${S.nom}.` : ""}`), t("small", tr("Prix d’exemple. L’agence confirme.", "Sample prices. The agency confirms.")));
    this.s.textContent = message(); $("[data-wa]").href = `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(message()); if (document.activeElement !== this.n) this.n.value = S.nom;
  },
};

/* ---------- l'assistance : on discute librement, l'IA comprend le besoin et propose. Ses outils sont ceux de la page ---------- */
const att = (ms) => new Promise((f) => setTimeout(f, calme ? 0 : ms));
const Chat = {
  su: new Set(), h: [], tour: {}, ouvert: false, depuis: null, change: false,
  init() {
    this.e = $(".aide"); this.c = $(".chat"); this.m = $(".micro"); this.champ = $(".ecrit input"); this.R = window.SpeechRecognition ?? window.webkitSpeechRecognition; $(".air").innerHTML = ["losange", "roue", "etoile", "croix", "spirale"].map(motif).join("");
    $(".aide-bouton").onclick = () => { tac(12); this.ouvre(); }; $(".aide .x").onclick = $(".choisi").onclick = () => { tac(); this.ferme(); };
    $(".ecrit").onsubmit = (e) => { e.preventDefault(); this.envoie(); }; this.champ.addEventListener("input", () => this.m.classList.toggle("envoi", !!this.champ.value.trim())); this.champ.addEventListener("focus", () => this.tais());
    this.m.onclick = () => { if (this.champ.value.trim() && !this.rec) return this.envoie(); if (Micro.ctx) return Micro.ferme?.(true); if (this.rec) return this.rec.stop(); this.ecoute(); };
    this.e.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); this.ferme(); } });
    /* On tire le panneau vers le bas pour le fermer. */
    $(".aide > header").addEventListener("pointerdown", (e) => { if (e.target.closest(".x")) return; const y0 = e.clientY, p = this.e; let d = 0; const m = (q) => { d = Math.max(0, q.clientY - y0); p.style.transition = "none"; p.style.translate = `0 ${d}px`; }, u = () => { removeEventListener("pointermove", m); removeEventListener("pointerup", u); removeEventListener("pointercancel", u); p.style.transition = p.style.translate = ""; if (d > 90) this.ferme(); }; addEventListener("pointermove", m); addEventListener("pointerup", u); addEventListener("pointercancel", u); });
    suivis.push(() => this.resume());
  },
  /* Ce qui est déjà choisi, en une ligne : on voit que l'assistance et la page parlent de la même chose. */
  resume() {
    const b = $(".choisi"), k = this.su, l = [k.has("voiture") && AUTOS[S.auto].nom, k.has("temps") && nJours(), k.has("lieu") && S.ville, k.has("chauffeur") && (S.chauffeur ? tr("chauffeur", "driver") : tr("je conduis", "I drive"))].filter(Boolean); b.hidden = !l.length; const t = l.join(", "); b.setAttribute("aria-label", `${t}. ${tr("Voir la page", "See the page")}`);
    const [a, z] = b.children; if (a.textContent !== t) { a.textContent = t; if (pret && !calme) a.animate([{ opacity: 0, filter: "blur(5px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 320 }); } z.textContent = k.has("voiture") ? fcfa(total()) : "";
  },

  /* --- ouvrir et fermer : la page garde les choix */
  async ouvre() {
    if (this.ouvert) return; this.ouvert = true; this.depuis = Vue.v; this.change = false; this.avant = document.activeElement; const R = document.documentElement;
    if (Vue.v === "accueil") await Vue.fond(() => { Vue.pose("choix"); R.dataset.aide = ""; Scene.mesure(); }); else Scene.recule(() => { R.dataset.aide = ""; }); history.pushState({ vue: Vue.v, aide: true }, "");
    this.e.inert = false; $("main").inert = true; this.e.focus({ preventScroll: true }); if (!this.h.length) this.salut();
  },
  range(net) { this.tais(); this.ouvert = false; const f = () => { delete document.documentElement.dataset.aide; }; net ? f() : Scene.recule(f); this.e.inert = true; $("main").inert = false; this.avant?.isConnected && this.avant.focus?.({ preventScroll: true }); },
  /* Rien choisi depuis l'accueil : on y retourne. Sinon on reste sur la réservation, déjà remplie. */
  ferme() { if (!this.ouvert) return; if (this.depuis === "accueil" && this.change) { this.range(); return history.replaceState({ vue: "choix" }, "", "#reserver"); } if (history.state?.aide) history.back(); else this.range(); },
  salut() {
    const deja = this.depuis !== "accueil"; this.dire(deja ? tr(`Vous regardez la ${AUTOS[S.auto].plein}. Dites-moi ce qu’il vous faut, je vous aide à choisir.`, `You are looking at the ${AUTOS[S.auto].plein}. Tell me what you need, I help you choose.`) : tr("Bonjour ! Dites-moi ce qu’il vous faut, avec vos mots. Je vous propose la voiture qui va bien.", "Hello! Tell me what you need, in your own words. I will suggest the right car."));
    this.pistes(deja ? tr(["Elle va bien pour Kribi ?", "Une moins chère", "On est 7"], ["Is it good for Kribi?", "A cheaper one", "We are 7"]) : tr(["On est 6, on va à Kribi", "C’est pour un mariage", "La moins chère, demain"], ["We are 6, going to Kribi", "It is for a wedding", "The cheapest, tomorrow"]));
  },

  /* --- écrire dans la discussion */
  bas(e) { requestAnimationFrame(() => { const c = this.c, fond = c.scrollHeight - c.clientHeight; c.scrollTo({ top: e ? Math.min(fond, e.offsetTop - c.offsetTop - 16) : fond, behavior: calme ? "auto" : "smooth" }); }); },
  /* La réponse se lit depuis son début, même quand un outil la suit. */
  entre(e, delay = 0) { this.c.append(e); if (!calme) e.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 440, delay, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }); this.bas(this.lu); return e; },
  dire(t) { const p = el("p", { class: "ia" }); t.replace(/'/g, "’").split(/ +/).forEach((w, i) => { if (i) p.append(" "); const s = el("i"); s.textContent = w; if (!calme) s.style.animationDelay = `${i * 28}ms`; p.append(s); }); this.c.append(p); this.lu = p; this.bas(p); return p; },
  moi(t) { this.lu = null; const p = el("p", { class: "moi" }); p.textContent = t; return this.entre(p); },
  pistes(l) { if (!l.length) return; const d = el("div", { class: "choix pistes" }); l.forEach((t) => d.append(bout("", () => this.parle(t)))); $$("button", d).forEach((b, i) => { b.textContent = l[i]; }); this.entre(d, 260); },
  /* Un outil déjà utilisé reste lisible, mais ne se touche plus. */
  fige() { $$(".pistes", this.c).forEach((x) => x.remove()); $$(".outil", this.c).forEach((x) => { if (x.dataset.outil === "voitures") return; x.remove(); }); },

  /* --- ce que l'IA montre */
  voitures(l) {
    const g = el("div", { class: "idees n" + l.length }); l.forEach(({ i, mot }) => { const a = AUTOS[i], b = bout(`<small></small><span class="case" style="background:${Ton.fond(i)}"><img src="${IMG[a.id + "-s"]}" alt=""></span><b>${a.nom}</b><em>${nb(a.prix)} F</em>`, () => { this.su.add("voiture"); this.change = true; Scene.regle(true); met({ auto: i }); this.parle(tr(`Je prends la ${a.nom}`, `I’ll take the ${a.nom}`)); }); b.firstChild.textContent = mot; b.dataset.i = i; b.setAttribute("aria-label", `${a.plein}, ${mot}, ${fcfa(a.prix)} ${tr("par jour", "a day")}`); g.append(b); });
    const o = el("div", { class: "outil nu", "data-outil": "voitures" }); o.append(g); const pose = () => $$("[data-i]", g).forEach((b) => b.setAttribute("aria-pressed", this.su.has("voiture") && +b.dataset.i === S.auto)); pose(); suivis.push(pose); this.entre(o, 200);
  },
  montre(q) {
    const o = el("div", { class: "outil", "data-outil": q });
    if (q === "temps") { const bas = el("div", { class: "valide" }); bas.append(bout(tr("C’est bon", "Done"), () => { this.su.add("temps").add("jour"); this.change = true; met({}); this.parle(S.h ? `${maj(nJours())} ${tr("le", "on")} ${fL.format(jour(S.a))}` : `${maj(nJours())}, ${S.n === 1 ? tr("le", "on") : tr("à partir du", "from")} ${fL.format(jour(S.a))}`); }, "action")); o.append(temps(), bas); }
    if (q === "chauffeur") { o.classList.add("nu"); o.append(conduite((v) => { this.change = true; setTimeout(() => this.parle(v ? tr("Avec un chauffeur", "With a driver") : tr("Je conduis moi-même", "I drive myself")), calme ? 0 : 240); }, true)); }
    if (q === "lieu") { o.classList.add("nu"); const d = el("div", { class: "choix ici" }), dit = () => { this.change = true; this.parle(tr(`Je suis ${aVille()}`, `I am ${aVille()}`)); }; d.append(bout(tr("À Douala", "In Douala"), () => { this.su.add("lieu"); Lieu.douala(); dit(); }), bout(tr("Dans une autre ville", "In another town"), () => Lieu.ouvre(dit, true))); o.append(d); }
    if (q === "recu") { o.classList.add("nu"); o.append(bout(`<span class="mot">${tr("Voir le reçu", "See the receipt")}<span class="total">${fcfa(total())}</span></span>`, () => { this.range(); history.replaceState({ vue: "choix" }, "", "#reserver"); Feuille.ouvre("recu"); }, "action")); }
    this.entre(o, 200);
  },

  /* --- une phrase, écrite, dite ou touchée */
  envoie() { const t = this.champ.value.trim(); if (!t) return; this.champ.value = ""; this.m.classList.remove("envoi"); tac(12); this.parle(t); },
  async parle(t) {
    this.tais(); const tour = this.tour; this.fige(); this.moi(t); this.h.push({ de: "client", texte: t }); const w = el("div", { class: "pensee", "aria-label": tr("Un instant", "One moment") }, ["roue", "losange", "etoile"].map(motif).join("")); this.c.append(w); this.e.classList.add("pense"); this.bas(); let r = null;
    if (IA.ok) try { r = await IA.parle(this.h); } catch { r = null; } else await att(420);
    if (this.tour !== tour) return w.remove(); r ??= secours(t); w.remove(); this.e.classList.remove("pense");
    this.applique(r.choix); this.dire(r.texte); if (r.voitures.length) this.voitures(r.voitures); if (r.montre) this.montre(r.montre); this.pistes(r.pistes);
    this.h.push({ de: "ia", texte: r.texte + (r.voitures.length ? ` [voitures montrées : ${r.voitures.map((v) => AUTOS[v.i].id).join(", ")}]` : "") + (r.montre ? ` [outil montré : ${r.montre}]` : "") });
  },
  /* La page change sous les yeux : la voiture roule en haut, la ligne du panneau se remplit. */
  applique(c) {
    const p = {}; if (c.auto !== null) { p.auto = c.auto; this.su.add("voiture"); Scene.regle(true); } if (c.a !== null) { p.a = c.a; this.su.add("jour"); } if (c.h) { p.h = c.h; p.n = 1; this.su.add("temps"); } else if (c.n) { p.n = c.n; p.h = 0; this.su.add("temps"); } if (c.chauffeur !== null) { p.chauffeur = c.chauffeur; this.su.add("chauffeur"); }
    if (c.ville) { p.ville = c.ville; p.region = bourg(c.ville)?.[1] ?? null; this.su.add("lieu"); } if (c.manuelle) p.manuelle = true;
    for (const k of ["nom", "occasion", "note", "pers", "budget", "par"]) if (c[k]) p[k] = c[k]; if (Object.keys(p).length) this.change = true; met(p);
  },

  /* --- la voix */
  tais() { const r = this.rec; this.rec = null; this.tour = {}; Micro.annule(); this.e.classList.remove("entend", "pense"); this.e.style.removeProperty("--voix"); $(".pensee", this.c)?.remove(); try { r?.abort(); } catch { /* déjà fini */ } this.champ.placeholder = tr("Écrivez ou parlez", "Write or speak"); },
  dit(m) { this.e.classList.remove("entend", "pense"); this.champ.placeholder = m; },
  async ecoute() {
    this.tais(); tac(12); const tour = this.tour; this.champ.value = "";
    if (IA.ok && Micro.possible()) {
      this.dit(tr("Je vous écoute…", "I’m listening…"));
      try {
        await Micro.ouvre((v) => this.e.style.setProperty("--voix", v.toFixed(2)), async (son) => {
          if (this.tour !== tour) return; if (!son) return this.dit(tr("Je n’ai rien entendu", "I heard nothing")); this.dit(tr("Un instant…", "One moment…")); this.e.classList.add("pense"); tac(8);
          let mots = ""; try { mots = (await IA.ecoute(son)).trim(); } catch { if (this.tour === tour) this.dit(tr("Réessayez, ou écrivez", "Try again, or write")); return; } if (this.tour !== tour) return; if (!mots) return this.dit(tr("Je n’ai pas bien entendu", "I didn’t hear well")); this.parle(mots);
        });
        if (this.tour === tour && Micro.ctx) this.e.classList.add("entend");
      } catch (e) { Micro.ctx = null; if (this.tour === tour) this.dit(e.name === "NotAllowedError" ? tr("Micro bloqué. Écrivez ici", "Microphone blocked. Write here") : e.name === "NotFoundError" ? tr("Aucun micro. Écrivez ici", "No microphone. Write here") : tr("Écrivez ici", "Write here")); } return;
    }
    if (!this.R) { this.dit(tr("Écrivez ici", "Write here")); return this.champ.focus(); }
    const r = this.rec = new this.R(); let faute = "", dit = ""; r.lang = tr("fr-FR", "en-GB"); r.interimResults = true; this.dit(tr("Je vous écoute…", "I’m listening…"));
    r.onresult = (e) => { if (this.rec === r) this.champ.value = dit = [...e.results].map((x) => x[0].transcript.trim()).join(" "); }; r.onerror = (e) => { faute = e.error; };
    r.onend = () => { if (this.rec !== r) return; this.tais(); this.champ.value = ""; if (dit) return this.parle(dit); this.dit(/not-allowed/.test(faute) ? tr("Micro bloqué. Écrivez ici", "Microphone blocked. Write here") : faute === "network" ? tr("Pas de réseau. Écrivez ici", "No network. Write here") : tr("Je n’ai rien entendu", "I heard nothing")); };
    try { r.start(); this.e.classList.add("entend"); } catch { this.rec = null; this.dit(tr("Écrivez ici", "Write here")); }
  },
};
suivis.push((avant) => { if (Vue.v !== "accueil" && avant.auto !== S.auto && pret) Chat.su.add("voiture"); if ($("#f-recu").open) Recu.ecrit(); });

/* Sans réseau : les règles comprennent la phrase, et la page propose quand même. */
const idees = () => {
  const p = Math.min(S.pers || 1, 7), tout = AUTOS.map((a, i) => ({ a, i })).filter((x) => x.a.places >= p), n = S.h ? 1 : S.n; let l = S.budget ? tout.filter((x) => x.a.prix * (S.par === "jour" ? 1 : n) <= S.budget) : tout; if (!l.length) l = tout.slice(0, 3);
  const fete = S.occasion === "mariage" || S.occasion === "ceremonie", dur = S.occasion === "village", veut = fete ? (x) => x.a.prix >= 80000 : dur ? (x) => x.a.genre === "4x4" : (x) => x.a.genre === "SUV"; const moins = l[0], belle = l.at(-1), reste = l.filter((x) => x !== moins && x !== belle), bon = reste.find(veut) ?? reste[Math.floor(reste.length / 2)];
  return [{ i: moins.i, mot: tr("La moins chère", "The cheapest") }, bon && { i: bon.i, mot: fete ? tr("Très chic", "Very smart") : dur ? tr("Un vrai 4x4", "A real 4x4") : tr("Le bon choix", "The right one") }, belle !== moins && { i: belle.i, mot: tr("La plus belle", "The finest") }].filter(Boolean);
};
/* Les règles parlent français : l'anglais simple y est ramené mot pour mot. */
const ANGLAIS = [[/\b(without|no) (a )?driver\b/g, "sans chauffeur"], [/\b(with )?(a |the )?driver\b/g, "avec chauffeur"], [/\bi(['’]ll| will| can)? drive( myself)?\b/g, "je conduis"], [/\b(we are|we're|we’re|there are)\b/g, "on est"], [/\bi(['’]m| am|['’]m staying) (in|at)\b/g, "je suis a"], [/\bfrom (\d+) to (\d+)\b/g, "du $1 au $2"], [/\b(the )?(cheapest|cheaper|cheap)( one)?\b/g, "la moins chere"], [/\bwedding\b/g, "mariage"], [/\bfamily\b/g, "famille"], [/\b(people|persons|passengers)\b/g, "personnes"], [/\bseats?\b/g, "places"], [/\bday after tomorrow\b/g, "apres-demain"], [/\btomorrow\b/g, "demain"], [/\b(today|now|tonight)\b/g, "aujourd'hui"], [/\bdays?\b/g, "jours"], [/\bhours?\b/g, "heures"], [/\bweeks?\b/g, "semaines"], [/\bweekend\b/g, "week-end"], [/\bfor\b/g, "pour"], [/\bto\b/g, "a"], [/\bin\b/g, "a"], [/\bred\b/g, "rouge"], [/\bblack\b/g, "noire"], [/\bwhite\b/g, "blanche"], [/\b(golden|gold)\b/g, "doree"], [/\bblue\b/g, "bleue"], [/\bgre?ay\b|\bgrey\b/g, "grise"], [/\bmanual\b/g, "manuelle"], [/\bautomatic\b/g, "automatique"], [/\bmy name is\b/g, "je m'appelle"], ...["un|one", "deux|two", "trois|three", "quatre|four", "cinq|five", "six|six", "sept|seven", "huit|eight", "neuf|nine", "dix|ten", "lundi|monday", "mardi|tuesday", "mercredi|wednesday", "jeudi|thursday", "vendredi|friday", "samedi|saturday", "dimanche|sunday", "janvier|january", "fevrier|february", "decembre|december"].map((x) => { const [f, e] = x.split("|"); return [new RegExp(`\\b${e}\\b`, "g"), f]; })];
const enFrancais = (t) => (EN ? ANGLAIS.reduce((s, [a, b]) => s.replace(a, b), t.toLowerCase()) : t);
/* « je suis à Garoua », « on est à Dschang » : la ville où l'on se trouve, pas celle où l'on va. */
const ouEst = (t) => { const m = nu(t).match(/\b(?:je suis|on est|nous sommes|j habite|je vis|je reste|livrer?|amener?|venez) (?:a|au|en|dans|ici a) (.{3,30})/); return m ? bourg(m[1]) ?? BOURGS.find(([n]) => m[1].startsWith(n)) ?? null : null; };
const secours = (dit) => {
  const t = enFrancais(dit), r = comprend(t), k = Chat.su, ici = ouEst(t), manu = /\bmanuelle\b/.test(plat(t)), c = { auto: r.auto, a: r.a, n: r.nj, h: r.nh, chauffeur: r.chauffeur, nom: r.nom, occasion: r.occasion, pers: r.pers, budget: r.budget, par: r.par, note: null, ville: ici?.[2] ?? null, manuelle: manu }; const o = { texte: "", choix: c, voitures: [], montre: null, pistes: [] }, dite = ici && ici[2] !== "Douala" ? tr(`Vous êtes à ${ici[2]} : l’agence confirme la route. `, `You are in ${ici[2]}: the agency confirms the road. `) : "";
  if (r.rien && !ici && !manu) { o.texte = tr("Je n’ai pas bien compris. Dites-moi combien vous êtes, ou votre budget.", "I didn’t quite get that. Tell me how many you are, or your budget."); o.pistes = tr(["On est 6", "La moins chère", "C’est pour un mariage"], ["We are 6", "The cheapest", "It is for a wedding"]); return o; }
  if (ici) r.ville = null; if (manu) o.texte = tr("Ici, les 12 voitures sont automatiques. Je note : une manuelle, si l’agence en a une. ", "Here, all 12 cars are automatic. I note it: a manual, if the agency has one. "); const debut = o.texte + dite; o.texte = "";
  const pers = r.pers ?? S.pers; if (pers || r.ville) c.note = [pers && (pers > 7 ? tr("Plus de 7 personnes", "More than 7 people") : EN ? (pers === 1 ? "1 person" : `${pers} people`) : `${pers} personne${pers > 1 ? "s" : ""}`), r.ville && r.ville !== "douala" && tr(`pour aller à ${VILLES[r.ville]}`, `going to ${VILLES[r.ville]}`)].filter(Boolean).join(", ").replace(/^[pg]/, (x) => x.toUpperCase()) || null;
  const dis = (x) => { o.texte = debut + (o.texte || x); };
  if (c.auto !== null && AUTOS[c.auto].places < Math.min(pers || 1, 7)) { o.texte = tr(`La ${AUTOS[c.auto].nom} a ${AUTOS[c.auto].places} places, vous êtes ${pers}. En voici de plus grandes.`, `The ${AUTOS[c.auto].nom} has ${AUTOS[c.auto].places} seats and you are ${pers}. Here are bigger ones.`); c.auto = null; }
  const etroite = c.auto === null && k.has("voiture") && r.pers && AUTOS[S.auto].places < Math.min(pers, 7); if (etroite) o.texte ||= tr(`À ${pers}, la ${AUTOS[S.auto].nom} est trop petite. En voici de plus grandes.`, `For ${pers}, the ${AUTOS[S.auto].nom} is too small. Here are bigger ones.`);
  const a = c.auto !== null, tps = r.nj || r.nh || k.has("temps"), ch = r.chauffeur !== null || k.has("chauffeur"); if (!a && (etroite || !k.has("voiture"))) { Object.assign(S, { pers: pers || S.pers, occasion: r.occasion ?? S.occasion, budget: r.budget ?? S.budget, par: r.par }); o.voitures = idees(); dis(tr("D’accord. Voici des voitures qui vous iraient.", "All right. Here are cars that would suit you.")); return o; }
  o.montre = !tps ? "temps" : !ici && !k.has("lieu") ? "lieu" : !ch ? "chauffeur" : "recu"; dis(a ? tr(`La ${AUTOS[c.auto].plein}, très bon choix.`, `The ${AUTOS[c.auto].plein}, very good choice.`) : debut ? "" : tr("C’est noté.", "Noted.")); o.texte = `${o.texte.trim()} ${{ temps: tr("Pour combien de temps ?", "For how long?"), lieu: tr("Où êtes-vous ?", "Where are you?"), chauffeur: tr("Qui conduit ?", "Who drives?"), recu: tr("Tout est prêt.", "Everything is ready.") }[o.montre]}`.trim(); return o;
};

/* ---------- les tiroirs : ce qui prend de la place monte du bas, et le bouton retour le referme ---------- */
const Feuille = {
  ouvre(n) { const f = $("#f-" + n), t = $(".tiroir", f); if (f.open) return; if (n === "recu") t.replaceChildren(Recu.fait()); history.pushState({ ...history.state, feuille: f.id }, ""); f.showModal(); $(".rouleau", f).scrollTop = 0; },
  init() {
    $("#f-temps .tiroir").append(temps(), bout(`<span class="mot">${tr("C’est bon", "Done")}<span class="total" data-r="total"></span></span>`, () => $("#f-temps").close(), "action"));
    Lieu.init(); Fiche.init();
    $$("dialog").forEach((f) => f.addEventListener("close", () => { if (history.state?.feuille === f.id) history.back(); }));
  },
};

/* ---------- deux vues, une seule voiture : l'accueil et la réservation ---------- */
const ICI = location.pathname + location.search;
const Vue = {
  v: "accueil", n: 0, y: 0, nom: { choix: "#reserver" },
  pose(v) { const R = document.documentElement; if (this.v === "accueil" && v !== "accueil") this.y = scrollY; this.v = R.dataset.vue = v; Mains.garde(v !== "accueil"); const y = v === "accueil" ? this.y : 0; scrollTo({ top: y, behavior: "instant" }); requestAnimationFrame(() => { if (this.v === v && Math.abs(scrollY - y) > 1 && y < document.documentElement.scrollHeight - innerHeight) scrollTo({ top: y, behavior: "instant" }); }); Scene.mesure(); $(".retour").hidden = v === "accueil"; },
  async va(v, pousse) {
    if (pousse) { history.pushState({ vue: v }, "", this.nom[v] ?? ICI); this.n++; } if (v !== this.v) this.fond(() => this.pose(v));
  },
  /* D'un écran à l'autre, la voiture glisse et le reste arrive en douceur. Pas de View Transition : pendant qu'elle joue, Safari n'écoute plus le doigt et coupe l'élan du défilement. */
  fond(f) {
    const de = this.de; this.de = null; Scene.recule(f, de); if (calme) return;
    (this.v === "accueil" ? [...$$(".promesse > *"), $(".prise"), $(".va-choix")] : [$(".retour"), ...$$(".choisir > *"), $(".va-recu")]).forEach((e, i) => { if (e.checkVisibility?.() ?? true) e.animate([{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }], { duration: 340, delay: 50 + i * 40, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }); });
  },
  retour() { if (this.n > 0) return history.back(); history.replaceState({ vue: "accueil" }, "", ICI); this.va("accueil"); },
  init() {
    const lit = () => ({ "#reserver": "choix" })[location.hash] ?? "accueil"; const g = temps(); g.classList.add("large"); const l = el("div", { class: "lignes" }); l.append(ligneTemps(), ligneLieu()); $(".choisir").append(l, el("h2", { class: "large" }, tr("Combien de temps ?", "How long?")), g, lieuLarge(), el("h2", {}, tr("Qui conduit ?", "Who drives?")), conduite()); Feuille.init();
    addEventListener("popstate", (e) => { const v = e.state?.vue ?? lit(); $$("dialog[open]").forEach((f) => { if (f.id !== e.state?.feuille) f.close(); }); if (Chat.ouvert && !e.state?.aide) Chat.range(v !== this.v); if (v !== this.v) this.n = Math.max(0, this.n - 1); this.va(v); });
    $(".retour").onclick = () => { tac(); this.retour(); }; $(".va-choix").onclick = () => { tac(12); Chat.su.add("voiture"); met({}); this.va("choix", true); }; /* Sur téléphone, la ville se demande une fois, juste avant le reçu. */ $(".va-recu").onclick = () => { tac(12); const f = () => Feuille.ouvre("recu"); Chat.su.has("lieu") || innerWidth >= 900 ? f() : Lieu.ouvre(f); }; $("[data-toutes]").onclick = () => { tac(); $("#voitures").scrollIntoView({ behavior: calme ? "auto" : "smooth" }); };
    /* La page garde elle-même l'endroit où on lisait : le navigateur, lui, retient celui de l'écran suivant. */
    try { history.scrollRestoration = "manual"; } catch { /* rien */ }
    if (lit() !== "accueil") { history.replaceState({ vue: "choix" }, "", "#reserver"); this.pose("choix"); } else this.pose("accueil");
    Mains.init();
  },
};

/* ---------- l'accueil : une voiture et un bouton ; plus bas, toutes les voitures, par envie ou par filtre ---------- */
const Accueil = {
  init() {
    const ENVIES = { mariage: [tr("Mariage", "Wedding"), "lc300", (a) => a.prix >= 50000 && a.genre !== "Berline"], voyage: [tr("Voyage", "Trip"), "x70", (a) => a.genre === "SUV"], village: ["Village", "t1", (a) => a.genre === "4x4"], affaires: [tr("Travail", "Work"), "camry", (a) => a.prix <= 45000] };
    const g = $(".grille"), n = $(".compte"), vide = $(".rien"); let envie = null;
    this.t = AUTOS.map((a, i) => { const v = el("div", { class: "une", "data-auto": a.id }), b = bout(`<span class="case"><img src="${IMG[a.id + "-s"]}" alt="" loading="lazy"></span><b>${a.plein}</b><small>${enBref(a)}</small><em>${fcfa(a.prix)}<i> ${tr("par jour", "a day")}</i></em>`, () => { Chat.su.add("voiture"); Vue.de = $("img", b).getBoundingClientRect(); met({ auto: i, occasion: envie }); Vue.va("choix", true); }, "prend"), d = bout(tr("Détails", "Details"), () => Fiche.ouvre(i), "lien"); d.setAttribute("aria-label", tr(`Détails, ${a.plein}`, `Details, ${a.plein}`)); v.append(b, d); g.append(v); return v; });
    const pose = (anime) => {
      const la = this.t.map((b) => (b.hidden ? null : b.getBoundingClientRect())), on = Filtre.on; let k = 0; this.t.forEach((b, i) => { b.hidden = !(!envie || ENVIES[envie][2](AUTOS[i])) || !Filtre.passe(AUTOS[i]); k += !b.hidden; });
      n.textContent = S.manuelle ? tr("C’est noté : nous demanderons une manuelle à l’agence. Choisissez la voiture qui s’en approche.", "Noted: we will ask the agency for a manual. Choose the closest car.") : k ? `${pl(k, tr("voiture", "car"))}${envie ? ` ${tr("pour", "for")} ${OCCASIONS[envie]}` : ""}` : ""; n.hidden = !n.textContent; tous.setAttribute("aria-pressed", !on.size && !envie); $$("[data-filtre]").forEach((b) => b.setAttribute("aria-pressed", on.has(b.dataset.filtre))); e.forEach((b) => b.setAttribute("aria-pressed", b.dataset.envie === envie));
      plus.textContent = on.size ? `${tr("Filtres", "Filters")}, ${on.size}` : tr("Tous les filtres", "All filters"); Filtre.voir.textContent = k ? tr(`Voir ${pl(k, "voiture")}`, `See ${pl(k, "car")}`) : tr("Aucune voiture", "No car"); $("#f-filtres .colle .lien").disabled = !on.size;
      /* Aucune voiture manuelle ici : on le dit, et on propose de la demander. */
      vide.hidden = !!k; if (!k) { const m = on.has("boite:manuelle"); vide.replaceChildren(el("p", {}, m ? tr("Ici, les 12 voitures sont automatiques.", "Here, all 12 cars are automatic.") : tr("Aucune voiture comme ça.", "No car like that.")), m ? bout(tr("Demander une manuelle", "Ask for a manual"), () => { on.delete("boite:manuelle"); met({ manuelle: true }); pose(true); }, "action") : bout(tr("Enlever les filtres", "Remove the filters"), () => { envie = null; met({ occasion: null }); Filtre.vide(); }, "action")); }
      if (anime && !calme) this.t.forEach((b, i) => { if (b.hidden) return; const q = b.getBoundingClientRect(), v = la[i]; b.animate(v ? [{ translate: `${v.left - q.left}px ${v.top - q.top}px` }, { translate: "0 0" }] : [{ opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1 }], { duration: 420, easing: "cubic-bezier(.2,0,0,1)" }); });
    };
    const e = Object.entries(ENVIES).map(([o, [nom, id]]) => { const b = bout(`<span class="case"><img src="${IMG[id + "-s"]}" alt="" draggable="false"></span>${nom}`, () => { envie = envie === o ? null : o; met({ occasion: envie }); pose(true); }); b.dataset.envie = o; $(".envies").append(b); return b; });
    const tous = bout(tr("Toutes", "All"), () => { envie = null; met({ occasion: null, manuelle: false }); Filtre.vide(); }), plus = bout("", () => Feuille.ouvre("filtres"), "plus"); plus.setAttribute("aria-haspopup", "dialog"); Filtre.init(() => pose(true));
    $(".filtres").append(tous, ...[["boite:auto", maj(MOTS.auto)], ["boite:manuelle", maj(MOTS.manuelle)], ["places:7", tr("7 places", "7 seats")], ["genre:4x4", "4x4"]].map(([k, m]) => Filtre.puce(k, m)), plus); pose(); suivis.push((a) => { if (a.manuelle !== S.manuelle) pose(); });
    const teint = () => { this.t.forEach((b, i) => { $(".case", b).style.background = Ton.fond(i); }); e.forEach((b) => { b.firstChild.style.background = Ton.fond(AUTOS.findIndex((a) => a.id === ENVIES[b.dataset.envie][1])); }); }; teint(); sombre.addEventListener("change", teint);
  },
};


/* ---------- les dix régions : un motif chacune, sa ville, sa route depuis Douala ---------- */
/* Dessinés d'après de vrais objets : la pirogue sawa, l'abbia des Beti, la case obus des Mousgoum, la robe de toghu, le mvet, la hutte mongulu, le zébu, le boukarou, le mont Cameroun. */
Object.assign(MOTIFS, {
  pirogue: `<path d="M-35-2C-16 7 4 8 20 0L16 9C-2 17-24 13-35-2Z" ${plein}/><path d="M18 3C28 0 35-6 34-15C33-23 22-24 20-16C19-10 27-8 29-14"/><path d="M-22-10L-28 20M-10-8L-16 23M2-8L-4 23M13-11L8 19"/><path d="M-34 29Q-27 24-20 29T-6 29T8 29T22 29T36 29" opacity=".55"/>`,
  abbia: `<g transform="rotate(24)"><path d="M0-34C25-17 25 17 0 34C-25 17-25-17 0-34Z"/><path d="M0-14V9C0 17 2 20 6 23"/><circle cy="-18" r="4" ${plein}/><path d="M-10-13Q-7-7 0-8Q7-7 10-13M-10 11Q-7 5 0 5Q7 5 10 11"/></g>`,
  obus: `<path d="M-26 29C-26 2-15-23-4-30H4C15-23 26 2 26 29"/><path d="M-34 29H34"/><path d="M-5 29V20A5 5 0 0 1 5 20V29Z" ${plein}/><path d="M0-22V-12M-8-13V-3M8-13V-3M0-5V5M-14 0V10M14 0V10M-9 12V21M9 12V21M-17 16V23M17 16V23"/>`,
  toghu: `<path d="M-8-31L-34-9L-25 5L-14-3L-24 32H24L14-3L25 5L34-9L8-31Q0-24-8-31Z"/><path d="M-13-27Q0-11 13-27M-18-22Q0-1 18-22"/><path d="M0 0L5 7L0 14L-5 7ZM-11 3L-7 8L-11 13L-15 8ZM11 3L15 8L11 13L7 8Z" ${plein}/><path d="M-22 26L-15 20L-7.500 26L0 20L7.500 26L15 20L22 26M-30-3L-24-12M30-3L24-12"/>`,
  mvet: `<g transform="rotate(-11)"><path d="M-35 0H36"/><path d="M8 0V-21"/><path d="M-33-1L8-19L34-1M-26-1L8-12L27-1"/><circle cx="-25" cy="11" r="9"/><path d="M-10 3H9A9.500 9.500 0 0 1-10 3Z" ${plein}/><path d="M13 27C11 14 14 4 21 4S31 14 29 27Z"/></g>`,
  mongulu: `<path d="M-30 27C-32-6-17-25 0-25S32-6 30 27"/><path d="M-35 27H35M0-25L-6-33M0-25L6-33"/><path d="M-8 27V17A8 8 0 0 1 8 17V27Z" ${plein}/><path d="M-27 9Q-21 0-15 9Q-9 0-3 6M27 9Q21 0 15 9Q9 0 3 6M-20-6Q-14-15-8-6Q0-15 8-6Q14-15 20-6"/>`,
  zebu: `<path d="M-8-8C-20-9-30-17-27-34M8-8C20-9 30-17 27-34"/><path d="M-9-8Q0-14 9-8L8 12Q9 28 0 28T-8 12Z"/><path d="M-10-3Q-23-7-29 2Q-19 7-9 3M10-3Q23-7 29 2Q19 7 9 3"/><path d="M0-5L4 2L0 9L-4 2Z" ${plein}/><path d="M-3.500 20.500h.1M3.500 20.500h.1"/>`,
  boukarou: `<path d="M0-30L33 4Q0 14-33 4Z"/><path d="M0-30V-35M-5-18L-16 6M0-14V8M5-18L16 6"/><path d="M-23 9V29H23V9"/><path d="M-6 29V16H6V29Z" ${plein}/>`,
  fako: `<path d="M-35 13Q-20 9-12-8Q-8-16-2-14Q4-13 8-8Q18 9 35 13"/><path d="M-3-12L-7-2L-3 3L-6 13H6L3 5L6-1L2-11Z" ${plein}/><path d="M-1-20C-7-25 5-29-1-35M-34 25Q-27 20-20 25T-6 25T8 25T22 25T36 25"/>`,
});
const YDE = "M65.6 472.9C92 500 128 502 155.6 483.5", BTA = `${YDE}S250 478 269 445.3`, NGD = `${BTA}S246 350 263.8 301.3`, GAR = `${NGD}S238 230 253.8 197.9`, BAF = "M65.6 472.9C58 440 74 412 99.3 398.1";
/* Du nord au sud, comme dans tiekMoi. */
const REGIONS = {
  "CM-EN": { nom: tr("Extrême-Nord", "Far North"), ville: "Maroua", x: 302.2, y: 130.2, motif: "obus", dit: tr("La case obus des Mousgoum", "The shell house of the Musgum"), d: `${GAR}S290 160 302.2 130.2`, villes: "Kousséri Mokolo Mora Yagoua Kaélé Waza" },
  "CM-NO": { nom: tr("Nord", "North"), ville: "Garoua", x: 253.8, y: 197.9, motif: "boukarou", dit: tr("Le boukarou, la case ronde", "The boukarou, the round hut"), d: GAR, villes: "Guider Figuil Poli Tcholliré Lagdo Pitoa" },
  "CM-AD": { nom: tr("Adamaoua", "Adamawa"), ville: "Ngaoundéré", x: 263.8, y: 301.3, motif: "zebu", dit: tr("Le zébu des éleveurs peuls", "The zebu of the Fulani herders"), d: NGD, villes: "Meiganga Tibati Banyo Tignère" },
  "CM-NW": { nom: tr("Nord-Ouest", "North-West"), ville: "Bamenda", x: 85.9, y: 372.7, motif: "toghu", dit: tr("Le toghu, velours brodé main", "Toghu, hand-embroidered velvet"), d: `${BAF}S104 380 85.9 372.7`, villes: "Kumbo Wum Ndop Nkambé Fundong Bali" },
  "CM-OU": { nom: tr("Ouest", "West"), ville: "Bafoussam", x: 99.3, y: 398.1, motif: "losange", dit: tr("Le ndop, l’étoffe des rois", "Ndop, the cloth of kings"), d: BAF, villes: "Dschang Foumban Mbouda Bangangté Bafang Foumbot Baham Bandjoun" },
  "CM-SW": { nom: tr("Sud-Ouest", "South-West"), ville: "Buea", x: 38.2, y: 467.5, motif: "fako", dit: tr("Le mont Cameroun, face à la mer", "Mount Cameroon, by the sea"), d: "M65.6 472.9C59 482 46 480 38.2 467.5", villes: "Limbé Kumba Tiko Mamfé Muyuka Limbe" },
  "CM-LT": { nom: "Littoral", ville: "Douala", x: 65.6, y: 472.9, motif: "pirogue", dit: tr("La pirogue des Sawa", "The canoe of the Sawa"), d: "", villes: "Édéa Nkongsamba Loum Manjo Mbanga Yabassi Melong Penja" },
  "CM-CE": { nom: "Centre", ville: "Yaoundé", x: 155.6, y: 483.5, motif: "abbia", dit: tr("L’abbia, le jeu des Beti", "Abbia, the game of the Beti"), d: YDE, villes: "Mbalmayo Obala Bafia Eséka Monatélé Nanga-Eboko Soa Mfou" },
  "CM-ES": { nom: tr("Est", "East"), ville: "Bertoua", x: 269, y: 445.3, motif: "mongulu", dit: tr("Le mongulu, la hutte des Baka", "The mongulu, the leaf hut of the Baka"), d: BTA, villes: "Batouri Abong-Mbang Yokadouma Garoua-Boulaï Bélabo" },
  "CM-SU": { nom: tr("Sud", "South"), ville: "Ebolowa", x: 137.4, y: 533.1, motif: "mvet", dit: tr("Le mvet, la harpe des conteurs", "The mvet, the storytellers’ harp"), d: `${YDE}S168 516 137.4 533.1`, villes: "Kribi Sangmélima Ambam Campo Lolodorf" },
};
/* « Dschang », « dschang » ou « Dsch » : la bonne région s'allume. */
const nu = (v) => plat(v).replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
const BOURGS = Object.entries(REGIONS).flatMap(([k, r]) => [r.ville, ...r.villes.split(" ")].map((v) => [nu(v), k, v]));
const bourg = (v) => { const p = nu(v ?? ""); return p ? BOURGS.find(([n]) => n === p) ?? (p.length > 3 ? BOURGS.find(([n]) => n.startsWith(p) || p.startsWith(`${n} `)) : null) : null; };
const aVille = (v = S.ville) => (v ? tr(`à ${v}`, `in ${v}`) : "…");

/* La carte se touche : la région se remplit de son motif, les autres s'effacent, la couture dorée reste. */
let cartes = 0;
const carte = (svg, touche, route) => {
  const id = `m${cartes++}`, L = Object.entries(REGIONS);
  svg.innerHTML = `<defs>${L.map(([k, l]) => `<pattern id="${id}${k}" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="rotate(${l.motif === "losange" ? 0 : -8})"><g transform="translate(11.5 11.5) scale(.235)" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${MOTIFS[l.motif]}</g></pattern>`).join("")}</defs>
    ${L.map(([k]) => `<path class="reg" data-k="${k}" d="${CARTE.r[k]}"/>`).join("")}${L.map(([k]) => `<g class="tisse" data-k="${k}"><path class="fond" d="${CARTE.r[k]}"/><path d="${CARTE.r[k]}" fill="url(#${id}${k})"/></g>`).join("")}
    <path class="bord" d="${CARTE.c}"/>${route ? '<path class="route" d=""/>' : ""}${L.map(([k, l]) => `<circle class="ville${k === "CM-LT" ? " chez" : ""}" data-k="${k}" cx="${l.x}" cy="${l.y}" r="${k === "CM-LT" ? 6 : 4}"/>`).join("")}<text class="chez-nom" x="54" y="${route ? 494 : 478}" text-anchor="end">Douala</text>${route ? '<image class="mini" width="62" height="42"/>' : ""}`;
  const E = $$("[data-k]", svg), k = (e) => e.target.closest?.("[data-k]")?.dataset.k; svg.addEventListener("click", (e) => { if (k(e)) touche(k(e)); }); if (route) svg.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse" && k(e)) touche(k(e), true); });
  return (r) => { svg.classList.toggle("une", !!r); E.forEach((e) => e.classList.toggle("la", e.dataset.k === r)); };
};

/* ---------- où êtes-vous ? À Douala, ou dans une autre ville : on touche sa région ---------- */
const Lieu = {
  suite: null, ailleurs: false,
  ouvre(f, ailleurs) { this.suite = f ?? null; this.ailleurs = ailleurs ?? S.ville !== "Douala"; if (this.ailleurs && S.ville === "Douala") met({ ville: "", region: null }); else this.pose(); Feuille.ouvre("lieu"); },
  douala() { this.ailleurs = false; met({ ville: "Douala", region: "CM-LT" }); },
  region(k) { tac(12); if (k === "CM-LT") return this.douala(); this.ailleurs = true; met({ ville: REGIONS[k].ville, region: k }); },
  init() {
    const t = $("#f-lieu .tiroir"), bas = this.bas = el("div", { class: "bascule", role: "group", "aria-label": tr("Où êtes-vous ?", "Where are you?") }), z = el("div", { class: "terre petite" }, `<svg class="trace" viewBox="-4 -2 408 602" role="img" aria-label="${tr("Carte des dix régions du Cameroun", "Map of the ten regions of Cameroon")}"></svg><div class="lieu" aria-live="polite"><i class="sceau" aria-hidden="true"></i><small></small><b></b><label class="champ"><input data-ville maxlength="30" autocomplete="address-level2" enterkeyhint="done"></label><span></span></div>`), l = el("div", { class: "choix regions", role: "group", "aria-label": tr("Votre région", "Your region") });
    this.u = [[tr("À Douala", "In Douala"), () => this.douala()], [tr("Une autre ville", "Another town"), () => { this.ailleurs = true; if (S.ville === "Douala") met({ ville: "", region: null }); else this.pose(); }]].map(([mot, f]) => { const b = bout(mot, f); bas.append(b); return b; });
    this.va = carte($("svg", z), (k) => this.region(k)); this.B = Object.entries(REGIONS).map(([k, r]) => { const b = bout(r.nom, () => this.region(k)); b.dataset.region = k; l.append(b); return b; }); [this.sceau, this.petit, this.nom, this.champ, this.dit] = $(".lieu", z).children;
    const n = this.n = $("input", this.champ); n.placeholder = tr("ou votre ville", "or your town"); n.setAttribute("aria-label", tr("Votre ville", "Your town")); n.addEventListener("input", () => { const v = n.value.trim(); met({ ville: v, region: bourg(v)?.[1] ?? S.region }); }); n.addEventListener("keydown", (e) => { if (e.key === "Enter") n.blur(); });
    this.ok = bout(tr("C’est bon", "Done"), () => { Chat.su.add("lieu"); met({}); const f = this.suite; this.suite = null; Suite.ferme(f ?? (() => {})); }, "action"); t.append(bas, z, l, this.ok);
    $("#f-lieu").addEventListener("close", () => { if (!S.ville) this.douala(); }); suivis.push(() => this.pose()); this.pose();
  },
  pose() {
    const r = REGIONS[S.region], a = this.ailleurs; if (!this.n) return; this.u.forEach((b, i) => b.setAttribute("aria-pressed", a === !!i)); this.bas.classList.toggle("deux", a); this.va(S.region); this.B.forEach((b) => b.setAttribute("aria-pressed", b.dataset.region === S.region));
    if (this.vu !== S.region) { this.vu = S.region; this.sceau.innerHTML = r ? motif(r.motif) : ""; if (r && pret && !calme) this.sceau.animate([{ opacity: 0, scale: 0.6, rotate: "-40deg" }, { opacity: 1, scale: 1, rotate: "0deg" }], { duration: 560, easing: "cubic-bezier(.3,1.4,.5,1)" }); }
    this.petit.textContent = r ? (a ? tr("Région", "Region") : r.nom) : ""; this.nom.textContent = !r ? tr("Touchez votre région", "Touch your region") : a ? r.nom : "Douala"; this.champ.hidden = !a; this.dit.hidden = a; this.dit.textContent = r?.dit ?? ""; if (document.activeElement !== this.n) this.n.value = S.ville; this.ok.disabled = !S.ville;
  },
};
/* Sur la réservation : une case à côté de celle des jours. Sur ordinateur, la question entière. */
const ligneLieu = () => { const b = bout(`<span class="sceau-mini" aria-hidden="true"></span><span class="dit"><b>${tr("Où ?", "Where?")}</b><span><em></em></span></span>`, () => Lieu.ouvre(), "ligne"), s = b.firstChild, em = $("em", b); let vu; b.dataset.ligne = "lieu"; const pose = () => { const t = Chat.su.has("lieu") ? S.ville || "…" : tr("À Douala ?", "In Douala?"); if (vu !== S.region) { vu = S.region; s.innerHTML = motif(REGIONS[vu]?.motif ?? "pirogue"); } if (em.textContent === t) return; em.textContent = t; b.setAttribute("aria-label", tr(`Où êtes-vous ? ${t}`, `Where are you? ${t}`)); if (pret && !calme) [em, s.firstChild].forEach((x) => x.animate([{ opacity: 0, filter: "blur(5px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 320 })); }; pose(); suivis.push(pose); return b; };
const lieuLarge = () => { const e = el("div", { class: "large ou-large" }, `<h2>${tr("Où êtes-vous ?", "Where are you?")}</h2><div class="bascule" role="group"></div>`), bas = e.lastChild, B = [bout(tr("À Douala", "In Douala"), () => { Chat.su.add("lieu"); Lieu.douala(); }), bout("", () => Lieu.ouvre(null, true))]; bas.append(...B); const pose = () => { const a = S.ville !== "Douala"; B[1].textContent = a && S.ville ? S.ville : tr("Une autre ville", "Another town"); B.forEach((b, i) => b.setAttribute("aria-pressed", a === !!i)); bas.classList.toggle("deux", a); }; pose(); suivis.push(pose); return e; };

/* ---------- la fiche d'une voiture : ses sièges, sa boîte, et le reste en lignes ---------- */
/* Carburant, année, bagages : relevés sur la même démonstration publique que les prix. Les douze y sont automatiques. À confirmer par Yamoo Drive. */
const FICHES = { camry: ["essence", "2008", 3], x50: ["essence"], highlander: ["essence", "2012", 4], x70: ["essence"], dashing: ["essence"], ml: ["essence", null, 4], x90: ["essence"], t1: ["essence"], t2: ["essence"], gxr: ["diesel", "2020 / 2023", 5], prado: ["diesel", "2023 à 2025"], lc300: ["diesel", "2024 / 2025"] };
AUTOS.forEach((a) => { const [carburant, annee, bagages] = FICHES[a.id]; Object.assign(a, { boite: "auto", carburant, annee, bagages }); });
const MOTS = { auto: tr("automatique", "automatic"), manuelle: tr("manuelle", "manual"), essence: tr("essence", "petrol"), diesel: "diesel", "4x4": "4x4", SUV: "SUV", Berline: tr("berline", "saloon") };
const enBref = (a) => `${a.places} ${tr("places", "seats")}, ${MOTS[a.boite]}`;

/* Les sièges vus du dessus, le nez à droite. Le conducteur est en couleur. */
const sieges = (n) => {
  const S7 = n === 7, rangs = [...(S7 ? [[24, [19, 47]]] : []), [S7 ? 53 : 45, [14, 33, 52]], [S7 ? 86 : 84, [18, 48]]]; let k = 0;
  return `<svg class="plan" viewBox="0 0 140 66" aria-hidden="true"><path class="coque" d="M16 3H96C120 3 137 13 137 33S120 63 96 63H16C7 63 3 58 3 50V16C3 8 7 3 16 3Z"/><path class="vitre" d="M103 10Q112 33 103 56"/>${rangs.reverse().flatMap(([x, l], r) => l.map((y) => `<g class="siege${!r && y === 18 ? " volant-la" : ""}" style="--k:${k++}"><rect x="${x - 7}" y="${y - 7}" width="15" height="14" rx="4.5"/><path d="M${x - 8} ${y - 6}V${y + 6}"/></g>`)).join("")}</svg>`;
};
/* Le levier : P R N D quand c'est automatique, la grille quand c'est à la main. */
const levier = (b) => (b === "auto" ? `<svg class="levier" viewBox="0 0 140 66" aria-hidden="true"><rect x="8" y="12" width="124" height="42" rx="21"/>${["P", "R", "N", "D"].map((l, i) => `<text x="${30 + i * 27}" y="39.500" text-anchor="middle"${i === 3 ? ' class="ici"' : ""}>${l}</text>`).join("")}<circle class="pommeau" cx="111" cy="33" r="17"/><text class="ici" x="111" y="39.500" text-anchor="middle">D</text></svg>`
  : '<svg class="levier" viewBox="0 0 140 66" aria-hidden="true"><path d="M44 14V52M70 14V52M96 14V52M44 33H96"/><circle class="pommeau" cx="44" cy="14" r="9"/></svg>');

const Fiche = {
  init() { $(".detail").onclick = () => { tac(); this.ouvre(S.auto); }; },
  ouvre(i) {
    const a = AUTOS[i], f = $("#f-fiche"), t = $(".tiroir", f), e = el("div", { class: "fiche" }, `<div class="case" style="background:${Ton.fond(i)}"><img src="${IMG[a.id]}" alt="" draggable="false"></div><p class="tarif"><b>${fcfa(a.prix)}</b> ${tr("par jour", "a day")}<span>${nb(aLheure(a.prix))} ${tr("l’heure", "an hour")}</span></p><div class="deux-vues"><figure>${sieges(a.places)}<figcaption>${a.places} ${tr("places", "seats")}</figcaption></figure><figure>${levier(a.boite)}<figcaption>${maj(MOTS[a.boite])}</figcaption></figure></div>`), dl = el("dl");
    [[tr("Carburant", "Fuel"), maj(MOTS[a.carburant])], [tr("Genre", "Type"), a.genre === "4x4" ? tr("4x4, pour toutes les routes", "4x4, for every road") : a.genre === "SUV" ? tr("SUV, haute et confortable", "SUV, high and comfortable") : tr("Berline, pour la ville", "Saloon, for the city")], a.bagages && [tr("Bagages", "Bags"), `${a.bagages} ${tr("valises", "suitcases")}`], a.annee && [tr("Année", "Year"), EN ? a.annee.replace(" à ", " to ") : a.annee]].filter(Boolean).forEach(([k, v]) => dl.append(el("dt", {}, k), el("dd", {}, v)));
    e.append(dl, el("p", { class: "petit" }, tr("Fiche d’exemple. L’agence confirme.", "Sample details. The agency confirms.")), bout(Vue.v === "accueil" ? tr("Réserver cette voiture", "Book this car") : tr("Je prends celle-ci", "I’ll take this one"), () => { Chat.su.add("voiture"); const la = Vue.v === "accueil"; Suite.ferme(() => { met({ auto: i }); if (la) Vue.va("choix", true); }); }, "action"));
    $("header b", f).textContent = a.plein; f.setAttribute("aria-label", a.plein); t.replaceChildren(e); Feuille.ouvre("fiche");
  },
};

/* ---------- les filtres : dans une même ligne on ajoute, d'une ligne à l'autre on resserre ---------- */
const FILTRES = [
  ["boite", tr("Boîte de vitesses", "Gearbox"), [["auto", maj(MOTS.auto)], ["manuelle", maj(MOTS.manuelle)]], (a) => a.boite],
  ["places", tr("Places", "Seats"), [["5", tr("5 places", "5 seats")], ["7", tr("7 places", "7 seats")]], (a) => String(a.places)],
  ["genre", tr("Genre", "Type"), [["Berline", maj(MOTS.Berline)], ["SUV", "SUV"], ["4x4", "4x4"]], (a) => a.genre],
  ["carburant", tr("Carburant", "Fuel"), [["essence", maj(MOTS.essence)], ["diesel", "Diesel"]], (a) => a.carburant],
  ["prix", tr("Prix par jour", "Price a day"), [["bas", tr(`Moins de ${nb(50000)}`, `Under ${nb(50000)}`)], ["moyen", tr(`${nb(50000)} à ${nb(90000)}`, `${nb(50000)} to ${nb(90000)}`)], ["haut", tr(`Plus de ${nb(90000)}`, `Over ${nb(90000)}`)]], (a) => (a.prix < 50000 ? "bas" : a.prix <= 90000 ? "moyen" : "haut")],
];
const Filtre = {
  on: new Set(), quand: null,
  passe(a) { return FILTRES.every(([g, , l, f]) => { const v = l.filter(([k]) => this.on.has(`${g}:${k}`)); return !v.length || v.some(([k]) => k === f(a)); }); },
  touche(k) { this.on.has(k) ? this.on.delete(k) : this.on.add(k); if (k === "boite:auto" && this.on.has(k)) met({ manuelle: false }); this.quand(); },
  puce(k, mot) { const b = bout(mot, () => this.touche(k)); b.dataset.filtre = k; return b; },
  vide() { this.on.clear(); this.quand(); },
  init(quand) {
    this.quand = quand; const t = $("#f-filtres .tiroir"); FILTRES.forEach(([g, nom, l]) => { const s = el("section", {}, `<h3>${nom}</h3>`), c = el("div", { class: "choix", role: "group", "aria-label": nom }); c.append(...l.map(([k, m]) => this.puce(`${g}:${k}`, m))); s.append(c); t.append(s); });
    this.voir = $("#f-filtres .colle .action"); this.voir.onclick = () => { tac(12); Suite.va("voitures"); }; $("#f-filtres .colle .lien").onclick = () => { tac(); this.vide(); };
  },
};

/* ---------- la suite de l'accueil : trois gestes, le chauffeur, le mariage, la carte, la fin ---------- */
const auVu = (e, f, seuil = 0.35) => new IntersectionObserver((l) => l.forEach((x) => f(x.isIntersecting, x)), { threshold: seuil }).observe(e);

const Suite = {
  init() {
    this.gestes(); this.volant(); this.noce(); this.carte(); this.fin(); this.suit();
    $$("[data-vers]").forEach((b) => { b.onclick = (e) => { e.preventDefault(); tac(); this.va(b.dataset.vers, b.dataset.pour); }; });
    $$("[data-ouvre]").forEach((b) => { b.onclick = () => { tac(); this.ferme(() => Feuille.ouvre(b.dataset.ouvre)); }; });
    $$("[data-conduit]").forEach((b) => { b.onclick = () => { tac(12); this.ferme(() => { Chat.su.add("chauffeur"); met({ chauffeur: true }); Vue.va("choix", true); }); }; });
    $$("[data-aider]").forEach((b) => { b.onclick = () => this.ferme(() => $(".aide-bouton").click()); });
    $$("[data-reserve]").forEach((b) => { b.onclick = () => $(".va-choix").click(); });
  },
  /* Le menu est un tiroir : on le referme d'abord, le reste suit. */
  ferme(f) { const d = $("dialog[open]"); if (!d) return f(); if (history.state?.feuille !== d.id) { d.close(); return f(); } addEventListener("popstate", () => setTimeout(f, 30), { once: true }); d.close(); },
  va(id, envie) {
    this.ferme(() => {
      if (envie) { const b = $(`[data-envie=${envie}]`); if (b.getAttribute("aria-pressed") !== "true") b.click(); }
      const c = $("#" + id); c.scrollIntoView({ behavior: calme ? "auto" : "smooth", block: "start" });
    });
  },

  /* 1. Trois gestes : un petit film, et la ligne qui parle s'allume. */
  gestes() {
    const f = $(".film"), l = $(".pas3"), DITS = tr(["Choisissez la voiture", "Dites quand et où", "Envoyez sur WhatsApp"], ["Choose the car", "Say when and where", "Send on WhatsApp"]);
    const doigt = '<i class="doigt"></i>', jours = [2, 3, 4, 5, 6].map((i, k) => `<span class="${k && k < 5 ? "pris" : ""}" style="--k:${k}"><b>${fj.format(jour(i))}</b>${k ? motif(JOUR[k - 1]) : ""}</span>`).join("");
    f.innerHTML = `<div class="s1"><div class="defile"></div>${doigt}</div><div class="s2"><b class="compte4">${pl(4, tr("jour", "day"))}</b><div class="bande">${jours}</div>${doigt}</div><div class="s3"><p class="part"></p><p class="rep">${tr("Oui, elle est disponible.", "Yes, it is available.")}</p></div>`;
    const garnit = () => { const i = Math.max(2, S.auto), T = [i - 2, i - 1, S.auto < 2 ? S.auto : i]; $(".defile", f).innerHTML = T.map((k) => `<img src="${IMG[AUTOS[k].id + "-s"]}" alt="" loading="lazy" draggable="false">`).join(""); $(".part", f).innerHTML = `${AUTOS[S.auto].plein}, ${pl(4, tr("jour", "day"))}<br>${fcfa(AUTOS[S.auto].prix * 4)}`; }; garnit(); suivis.push((a) => { if (a.auto !== S.auto) garnit(); });
    const B = DITS.map((m, i) => { const b = bout(`<i>${i + 1}</i><b>${m}</b><s></s>`, () => { tac(); joue(i); }); const li = el("li"); li.append(b); l.append(li); return b; });
    let n = 0, la = false, h = 0;
    const joue = (i) => { n = i; clearTimeout(h); f.removeAttribute("data-i"); void f.offsetWidth; f.dataset.i = i; B.forEach((b, k) => { b.classList.toggle("ici", k === i); b.setAttribute("aria-current", k === i ? "step" : "false"); }); if (la && !calme) h = setTimeout(() => joue((n + 1) % 3), 4200); };
    joue(0); auVu(f, (v) => { if (v === la) return; la = v; $(".gestes").classList.toggle("joue", v); v ? joue(0) : clearTimeout(h); }, 0.5);
  },

  /* 2. Le chauffeur : la voiture noire arrive et allume ses phares. */
  volant() {
    const p = $(".volant .entre"), a = "gxr"; p.innerHTML = `<div class="auto"><img src="${IMG[a]}" alt="" loading="lazy" draggable="false">${PHARES[a].map(([x, y], j) => `<i class="phare${j ? " loin" : ""}" style="left:${x}%;top:${y}%"></i>`).join("")}</div>`;
    auVu(p, (v) => { p.classList.toggle("la", v); if (v) setTimeout(() => p.firstChild.classList.add("brille"), 700); else p.firstChild.classList.remove("brille"); }, 0.4);
  },

  /* 3. Le mariage : trois voitures en file, et les motifs tombent comme des confettis. */
  noce() {
    const c = $(".cortege"); c.innerHTML = ["gxr", "prado", "lc300"].map((a, i) => `<span class="v${i}"><img src="${IMG[a]}" alt="" loading="lazy" draggable="false"></span>`).join("") + '<div class="pluie"></div>';
    const M = Object.keys(MOTIFS), P = $(".pluie", c); P.innerHTML = Array.from({ length: 22 }, (_, i) => `<span style="left:${(i * 37 + 5) % 98}%;--d:${((i * 53) % 100) / 60}s;--t:${2.2 + ((i * 29) % 10) / 8}s;--r:${((i * 71) % 260) - 130}deg;--l:${9 + ((i * 17) % 9)}px">${motif(M[i % M.length])}</span>`).join("");
    auVu(c, (v) => c.classList.toggle("la", v), 0.45);
  },

  /* 4. La carte : comme dans tiekMoi, on touche une région. La voiture choisie y va depuis Douala. */
  carte() {
    const z = $(".pays"), svg = $(".trace", z), l = $(".lieu", z), [sceau, petit, nom, chef, dit] = l.children, ici_ = $(".j-y-suis", z), liste = $(".ou", z), K = ["CM-LT", "CM-SW", "CM-OU", "CM-NW", "CM-CE", "CM-SU", "CM-ES", "CM-AD", "CM-NO", "CM-EN"]; let ici = null, raf = 0, tour = 0, la = false, touche = false;
    const allume = carte(svg, (k, survol) => { if (survol && k === ici) return; if (!survol) tac(); touche = true; clearTimeout(tour); va(k); }, true), route = $(".route", svg), mini = $(".mini", svg), pose = (p) => { mini.setAttribute("x", p.x - 31); mini.setAttribute("y", p.y - 39); };
    const habille = () => mini.setAttribute("href", IMG[AUTOS[S.auto].id + "-s"]); habille(); suivis.push((a) => { if (a.auto !== S.auto) habille(); }); petit.textContent = tr("Région", "Region");
    const B = Object.entries(REGIONS).map(([k, r]) => { const b = bout(`<b>${r.nom}</b><small>${r.ville}</small>`, () => { touche = true; clearTimeout(tour); va(k); }); b.dataset.lieu = k; b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && ici !== k) { touche = true; clearTimeout(tour); va(k); } }); liste.append(b); return b; });
    ici_.onclick = () => { tac(12); const r = REGIONS[ici]; Chat.su.add("lieu"); Lieu.ailleurs = ici !== "CM-LT"; met({ ville: r.ville, region: ici }); Vue.va("choix", true); };
    const va = (k) => {
      const r = REGIONS[k]; ici = k; allume(k); B.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lieu === k)); sceau.innerHTML = motif(r.motif); nom.textContent = r.nom; chef.textContent = tr(`Chef-lieu : ${r.ville}`, `Capital: ${r.ville}`); dit.textContent = r.dit; ici_.textContent = tr(`Je suis à ${r.ville}`, `I am in ${r.ville}`); route.setAttribute("d", r.d || `M${r.x} ${r.y}h.1`); const L = route.getTotalLength(); cancelAnimationFrame(raf); const suite = (ms) => { if (!touche) { clearTimeout(tour); tour = setTimeout(() => { la && !touche && va(K[(K.indexOf(ici) + 1) % K.length]); }, ms); } };
      if (calme || !la) { route.style.strokeDasharray = ""; pose(r); return; }
      sceau.animate([{ opacity: 0, scale: 0.6, rotate: "-40deg" }, { opacity: 1, scale: 1, rotate: "0deg" }], { duration: 620, easing: "cubic-bezier(.3,1.4,.5,1)" }); [nom, chef, dit].forEach((e, i) => e.animate([{ opacity: 0, filter: "blur(6px)", translate: "0 6px" }, { opacity: 1, filter: "blur(0)", translate: "0 0" }], { duration: 420, delay: 60 * i, fill: "backwards", easing: "cubic-bezier(.2,0,0,1)" }));
      const t0 = performance.now(), D = L < 1 ? 1 : Math.min(2600, 700 + L * 2.8), pas = (t) => { const u = borne((t - t0) / D, 0, 1), e = u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; route.style.strokeDasharray = `${L * e} ${L + 1}`; pose(route.getPointAtLength(L * e)); if (u < 1) raf = requestAnimationFrame(pas); }; pas(t0); suite(D + 2400);
    };
    va("CM-LT"); auVu(svg, (v) => { if (v === la) return; la = v; v ? va(ici) : (clearTimeout(tour), cancelAnimationFrame(raf)); }, 0.35);
  },

  /* 5. La fin : la voiture choisie vient se garer sur le nom. */
  fin() {
    $(".frise").innerHTML = Object.values(REGIONS).map((r) => motif(r.motif)).join("");
    const g = $(".enseigne"), im = $("img", g), pose = () => { im.src = IMG[AUTOS[S.auto].id]; }; suivis.push((a) => { if (a.auto !== S.auto && im.src) pose(); });
    auVu(g, (v) => { if (v && !im.src) pose(); g.classList.toggle("la", v); }, 0.3);
  },

  /* La voiture choisie reste toujours sous la main, même en bas de la page. */
  suit() {
    const b = $(".suit"), im = $("img", b), pose = () => { im.src = IMG[AUTOS[S.auto].id + "-s"]; }; pose(); suivis.push((a) => { if (a.auto !== S.auto) pose(); }); let haut = true, bas = false, pays = false;
    const f = () => { const m = !haut && !bas && !pays; b.classList.toggle("la", m); b.inert = !m; }; new IntersectionObserver(([x]) => { haut = x.isIntersecting || x.boundingClientRect.top > 0; f(); }).observe($(".va-choix")); new IntersectionObserver(([x]) => { bas = x.isIntersecting; f(); }, { rootMargin: "0px 0px -20% 0px" }).observe($(".pied")); /* Sur la carte, la barre cacherait Douala. */ new IntersectionObserver(([x]) => { pays = x.isIntersecting; f(); }, { rootMargin: "-10% 0px -30% 0px" }).observe($(".terre")); f();
  },
};
/* ---------- l'ouverture : le logo, puis son nom ; ils descendent, et le fond devient la carte de la voiture ---------- */
async function ouverture() {
  const A = $(".accueil"); if (calme) return A.remove();
  if (IMG["ouverture-perso"]) A.append(el("img", { class: "affiche", src: IMG["ouverture-perso"], alt: "" }));
  const bloc = A.firstElementChild, [logo, nom, mot] = bloc.children, doux = "cubic-bezier(.2,0,0,1)";
  const entre = (e, delay, y = 10) => e?.animate([{ opacity: 0, translate: `0 ${y}px`, filter: "blur(8px)" }, { opacity: 1, translate: "0 0", filter: "blur(0)" }], { duration: 700, delay, easing: doux, fill: "backwards" });
  logo.animate([{ opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.3,.5,1)", fill: "backwards" }); entre(nom, 380, 16); entre(mot, 540, 16);
  let passe; const touche = new Promise((r) => { passe = r; }); A.onclick = passe; Scene.piste.style.opacity = 0;
  await Promise.race([new Promise((r) => setTimeout(r, 1900)), touche]);
  const c = Scene.carte.getBoundingClientRect(), rayon = getComputedStyle(Scene.carte).borderTopLeftRadius;
  bloc.animate([{ opacity: 1, translate: "0 0" }, { opacity: 1, offset: 0.45 }, { opacity: 0, translate: `0 ${innerHeight * 0.3}px` }], { duration: 620, easing: "cubic-bezier(.5,0,.75,.4)", fill: "forwards" });
  const ferme = A.animate([{ clipPath: "inset(0 0 0 0 round 0px)" }, { clipPath: `inset(${c.top}px ${innerWidth - c.right}px ${innerHeight - c.bottom}px ${c.left}px round ${rayon})` }], { duration: 720, delay: 200, easing: "cubic-bezier(.6,0,.1,1)", fill: "forwards" });
  /* Le bas arrive pendant que la carte se forme : jamais d'écran vide, jamais de clignotement. */
  [$("main > header"), ...$$(".promesse > *"), $(".prise"), ...$$(".choisir > *"), $(".rang"), $(".aide-bouton")].forEach((e, i) => entre(e, 640 + i * 55));
  entre(Scene.noms, 1000, 26);
  const V = Scene.autos[S.auto], temps = { duration: 1400, delay: 880, fill: "backwards" }; Scene.piste.style.opacity = "";
  Scene.autos.forEach((a) => { if (a !== V) a.animate([{ opacity: 0 }, { opacity: a.style.opacity || 0 }], { duration: 500, delay: 1900, fill: "backwards" }); });
  V.animate([{ translate: `${-Scene.W * 1.05}px 0` }, { translate: "9px 0", offset: 0.76, easing: "ease-in-out" }, { translate: "0 0" }], { ...temps, easing: "cubic-bezier(.12,.7,.2,1)" });
  V.firstChild.animate([{ transform: "rotate(0)" }, { transform: "rotate(-.5deg)", offset: 0.4 }, { transform: "rotate(1.3deg)", offset: 0.72 }, { transform: "rotate(-.5deg)", offset: 0.88 }, { transform: "rotate(0)" }], { ...temps, duration: 1650, easing: "ease-in-out" });
  await ferme.finished; A.remove();
}

Langue.page(); const retour = Langue.reprend(); if (retour) $(".accueil").remove();
Promise.race([document.fonts.load('560 40px "Mona Sans Variable"'), new Promise((r) => setTimeout(r, 1500))]).finally(async () => {
  Scene.init(); Chat.init(); Vue.init(); Accueil.init(); Suite.init(); met({}); Scene.vue = S.auto; Scene.mesure();
  const m = Scene.autos[S.auto].firstChild; await Promise.race([m.decode().catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
  document.documentElement.classList.add("la"); if (retour) { Vue.y = retour.y; if (Vue.v === "accueil") scrollTo({ top: retour.y, behavior: "instant" }); } else ouverture(); pret = true;
  setTimeout(() => Scene.charge(true), 2600); setTimeout(() => Scene.brille(S.auto), calme || retour ? 0 : 3600); IA.etat();
});
