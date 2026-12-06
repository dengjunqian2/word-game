// Dictionary: common words, 3-9 letters, bit-packed base-85 (v61 lever).
// The space-separated literal cost 30,735 B; 5 bits/letter + 3 bits/length
// packs 26389 letters into 18267 bytes / 22835 chars, saving ~7.3 KB.
// Layout: 13-bit word count, then per word a 3-bit (length-3) + 5 bits per
// letter (a=0). Words decode in dictionary order, so every index THEMES_ARR
// and DAILY_IDX use is stable. New words are appended at the end.
const DICT_B85 = 'vmE]2V-$*9Ux3y8AViN,AOJ,(pS/ri9#$c+e/g/f4xBS.H9Q9pYkr4F)&gp6K=<sH4xUox&-;BGAKZR-B^nf&GP;sOQ8&Al9#d^A(t-SfZ$NyG2PE=HZ$Nl=NP10RwM+tufq6Le5w@e0Bd>Q]i[21HFnr/:&/5<:Al!#WHN&6ths*b1sto>zMT+[Ec%QiR1r5MTr9ydP9>),5U6RsdB-v>TCzB.RO<h/g:.wm(prBFOW5j]50r?b,Jxzitufoo?1h)]1g26B.t4-6,Amj>e$sepRu$?X,)?J?OV;]yQ,C[a]I-ZJ>QGdeQ9&*/74)9A>D3)dFC%3enK>V8WU3BuFg?Y5shl+C-U<vI+Lw7Jd&:%$KK>Z$)Kf1boBh+n%7@f6Tfq@S4F2E):C*xtFBi+5[W0w--Bn4gcXvh%BC/)w)p]I]dDXMMMu2^$.XbzLc0)N(!XRle=L4j/&v=I[[X[HjF1l7VBpcT]6ul,f6Bw*!Jp=9>2AhnZGx*?/itbTO(zoR9ra(&a^NeokUfFRJS44=xwccw))uaPDKft76:Ie/4&KhzS=B%fZOcraSW(SX]Bqnr$QU0fvGg*?e*VSx^IDt-(#FQ?kXh5tn,AN:ocsDwh9FZ^p2Bm,3YKgb=fsIC2Y::!,rUyNeLpN8.<B?5/JK2?]7U38YRBqBrtY<7E;<nH^3u[ZXY.?E5pAe,!dVhoZ/fSp<,Kn356C<fbIqys=$p.!ndL6HouF,x=ldlqHXO!RG,/HVG4.byk[XigT(U>z@>F/tPqC>,XbY<79^LOxCV0u%7WMGOYTAiatb6jXpuV9+d@tN,-9DV?fx0LK(lpN]7RGM(-SQNafyF[ML>uz*MDFVYBWB9;ygb3%I=gXGc.XvGIAh6h*cNP30N&@zb#q:TNF/3VS+LY!BwVqM.1$hX<ZQIjwxO;?Tz(eH=WVDD#$HnmCclp!i*Y<+]TLA]sDrA%+6Vq?D>(:x@Wk9%8Rx#tgQ&MOo@Ij2KSe<zFA4H-ao*q/bI)OS$Ifdm+nz4?Y3D>(&V#NO$WXMr8&pcUFAVc%;LU$YOCEI%m,C5!)X$M;kU(-&2lI6=^mRDv6xuiohNB]:c&GnBlKVF(NUIe!wXEP2jBrT!SMqQEXTQ(8SZxB+sJERv*5OyHc6H!@Oatc.*2F2@/ms&$6Ou[-Om1lJ=TCJrNJuD&p90;M6rOMKKWQ<a5MIm3,BcLE1+jpPpUqQ:<GQ[y>pGqDM[c0Yu)FnvYjA<#OQFy[9fK>F:g-GaC+Ie;gn0JgVe(hFY:jJ8Y)T>15)9>/rte>)cv?Y+s-BgBH0uzn)aBf^IBA6qeU#AlCdVSr)sKf8;Lu0Mr!uzpn.BqFoJA%$-(t:RWqgS>mlV;a7Cp+H]%xCD5IFqbp>C#4hBqn:D2VYCv/Li[0HSCsYp3fkf7WuJp8Lyf-iu!fU)1DH$Dga!FYGK]zOsiTGEp,=!wL3#:cE;-X51h!Q&K1j(>Lk%^2S2^PWC.blNt)tm^/55F*rz?:fFpP^#Wd0gxr(5mssBnr##OGW7p.)BrQ:R;!F,X0OOM=7]!G=[oH(!fJ)P0Q+VbvsPMGmG8GD?>pOn;0Z(H:<bEWDCf-fLHtu1A-iyoGRL*z])UBgdi$yL.0(9*,jFNewyGLF/2g-*=Jek5NfMt)]?8KAtlBihyEX6eKcck<Sy-DMxk;yf0mtZQM1!!jKGHJ4c.4ZG=L>0mudwA)vpQCJGCVfR,JvP=+F#xNJDmZQsJwU@.^u$6mXye>)0]$O/osGZgn0<T;qrLA)U#L7oXht)S5Txx))#0!tD!*&3+$GZ0Wdlge4rCP;vBw.Cm[Rop;6yi[ERp=%t?ZG=QUPOc<XV@E(jylxWv>(PG*5V@E<ZU#UlHV0fntHdjFS!33uyrr+IlI]PqU=+Y8QA:o6tcBJt*04r3D@SyqWusH,K?>><4@7EXZ<ZqvDN9a1A),P:XUzjBq%M*caDr^<F&;?+KcYwKujHG[XTcK4wY>nmWu4AEu?9%f4[*b/r<$HKWlodUeBGk?)<v<TQJqLedXQ%MForf29<58V-!===2ZjkKug?I3XuVVOLgNPt%w??^Ld>V=a*!@bQ%X@jA[D8#rCklmt4GA!fd/z?r/5K-tJ>f1F,:!LfCh&1PmO<o0hsGuu[lmgU*FEMAK80g$tK37uZ[7<A34App1/9hU+dWdAVkOmKi:8dv;PtJFrXT[5=AmnLqx?[5F/$$*5V@oi,LBVWv4:MK@sNIVGU-6LPAHw0k!AGrNYWagX2WJ<TEUIm=g3]T.:$l$yjh&uORY%Xda=zL!5>XtKgE?Rjx-Nh&OQ>QN+7]Kt5Hu*unRhq[e)uG8fIRO9o=wZ$N224J+k5BESvhUy.2zQAr0zAea8kV.C9:&?K+6hoIV2at#OYQ#e(5pxkODIhND;tc(aQW4=Z^F4Zj^Ka^ruIiL1!u)4b]:hS-Wup[5>0M=MeW4@O?F<SNXQ)oAaNKGp>0Jr3GPqKC(v+o*vERPd>(Xj8<2CVnMNi>3dP&wl)R!gk@I.9I,3j1j2)-LkAK2n[%R%XoZx-gZfu08)q$vh#K8DSz&Xiz1r5w/XWri%2MkbeRRFVzp+A]$n#Xo(NB(Lq)5Eu)Z9-=&njtACHm/z>X1qwrjc/*X,Va$6gAk8w^El[drNAej90L5KvwuZ2A:Bh0QeWg]#?&ZgVwuZ;[HMEpVyufuiXwgbvWqOA5ZsXh$yBt7497,$oju0^Dou1Y#Ar>TpSs8A9>5S/wOK%XW!Oa]*(Xe]gYi[$CzunlwMLVSmGPn&WfH)iD0tMJmO5XH5+FqHeFu)bGFC+=gGtUn:SGToDCAp<,mK*G(Jwgn0=2nqM]:UX:ov>O0&%#wlv(Qx28kwGOaWi,pon7eqSZ986lFl#UgF+SaqLX2)SVSma&NPiAgw;vk[Y$,Pm$4zy*L&s9,aj)<cL]w9vbPYypLj=J1SMN4!bBK#^C?i4Gdw0bd9@zPBr,yB%CAnrM7aSm1d32^HO+m?kLZQY%u&<!BsKs!0XbmFpkIq1*79RD%GGvyEO@e:d-K0(@<(YeFm=o?!ePD]GPH.&Iq4L+=u?xT*0NN),(fRnc/<T2]sG3qg%#Js)/Wf8Fq1O<#U0.A,a*/y@q>EAAWPT*1Z%efxd!>tLK$fwCJjEnK0aOPDX(s9ZF-?C7Z)mL+xTGiuZ)8@MM<I3CqAG?5Ad<8YhM9<1DNZI?Ki(5LARr%)C1=Y-i<]W.gU4VvWS]sZan$)ZxtP+1FyChbK[qfn5w0VkqDbm2Ol7urJ&N&TLA=V6q2FH@Z>?xgzt-@%CIo@Rh53JAQXQw.c8A0c.p6<gaFQfsQWY0akI8s@G(K]4YAhPpe[[3pC==Tbx.^V0WD1ZLN#%R03nmx<$#962$M<rUDITwoIi.vK0YR?EN&B8Z8CYr1/3t*Sle<UzX236SMC$84-js?jP)XvlcBxKqdRb3,SKzQT$9BH97+3!asK5^<U$Y@MF/5-esRYcbxDO,bbH&g5wM.B$s2-Zx4Isy;Vl=F3W5Mo*ges9=eDGRBqoIn7%W4oV1RVe9Rpheft:@Kq0k],2YLha^O=X>k/]s>sWIbg%c?vavdOc<Cc^ZGFio/+YRWt+&c!z=%q4z@3pe2g:9*<-BGJS$.BUOUZH:5W($uBb&w/r7^Meaq/H$9frD?bC%0k.YH(xTozLd,C+F6v0nuhqolKcz-zr=(A5K4>,/g1DxBQavi?O7?sYwq6YljwJ@N:u^U&MeHZe-qnYSMefWF/WFbyu1[8*WgybRaUKHGIh8<P0GJc:KjhO[CP)FOm<n%0yp-2W(f>?dxtyBKWgkV&L2E)(Zh8FrF4!t%IiMvI0M!vhL*IbVQ,#vYMg-9YGrAk*FrSDj7@f0%d]ZIo)<P-hQy6%4Ij?+sLd$v:RE1s*aEF.tFswz/tb5V:9!hpTC6GLAF=8i]-JKWb(h)jAc0j;;QvLAdaXj?%yNwNGZG&*qFyJ.l$Ccx*ti%xup<S*MDLqrwqDBbFIX1jFgkS$T$Yg=SD9=L3C&Ao<xU/ZIk22#^K1@e/IB0Vg*F,AIq0l,Y<X9hKtc&SUF=>h<.mzmwP>OY?QAN)svmLbQV?f*kV!6sDkBW#B7PX$uq1j/l%XkiMXY52*B@5TH8CcClNm1(i(XtL?XvrUslf/YrGc;Q5lg7g8y9jQV0k23pZotBHmc:wZxROw!WSP;eAy?lUcn]NG/6m($pXNT$/)/*isDe$l%=2BMDP#dl(w;]IE<1k6q#5b*CA$lhpVdN+W4bymKfc4f9!-QhAq%!(QCt&BICDrZEBB(frMfU,DU]N@Q)?n]Ij1/bER+)l(f9?9h7!,DQ.B^hrUH>Ex;z)VY?)jJc1PH2AJ!*,Xj]!=L5Uw2Y?).X10TAcgXC)gNkBLeKqC)HT1X@Lgsd84EfB50F+cwqAF*yys.;HmAjzX=A*UT1u)6!q$u?SB5w@J/)Ri-?U(nM,%;+2/Rsz!kx;0?ou[NUx:Y9ba31K!yQ:T,3NEH?CAf3M7A4^iwWBs8pkPZn2z&*Q!QxKEG5S!*IXx$T[!G[iivR<tTO:b*^XfO%8l3CWgMN/)9%3f;hV<K:Ba$@;nte!NYg2#.rV!6rs-RR6NZ#b!Q&WP]0bG-$nvlhwLYmp6hDZI$?6e1=QNxw;OsKhGOsldiGQ=6X>a&DfbRX2S,eBh,j%;usr9!OTsAn9@rL@rS!L4m.WG<p%GBAQpotSAoWca/=y#A56?!ExjSF+0I&NfCq?YJm#o44,Lycc(p7RHzx-YCWCTuYWA0DpEn7qo7O#wY6;bgMg)mU40V@czsj,ug,@mb9vB8rN#7e6GjlRN.ouWW6([eLf.,nX57IcxspqFvF,;n$7.&iw0K;.Fev?/c=?WfFysycJHes+i/@.3wH3>GVB5lXJ%hB9I0vSSB!!Zg(IX16ES7;<0Y:?yhxb=KV/DQQx>EJ<RVfu7$hBQ63,4*4pisEVD4[9TQIWa/D51G5(sYb-N[D@f/ciakr[Bt]G]xY<lp8-bwKjy^l7AaVMK!Dud;M<UQDt(<LJ]&z.#mTSAD)RUD-<#1gM*ilc91*.9$Wg5A*P?9uq8J>e:o5Epg&WKdBnHF5-7jt+8(*jpahVbC$:LwBhcB52PcZ&f3=a3pa(a.1eOq+e;e:RXu7O=x*u]DNc()mcZHH<GPhyrQNS*UYk/v(9+41gKayGkRjh5nLA[Mph<xbcw>og2qm.[[wTzV@LRdY@Fz!%UA!h$St*mE$*<BM@i[!cQF64T2Wc@hksQ+$Ucf:HbvVPplQMM/axSrYzy7=XO#.M>V$M+hvQa/!]r+C8p6e!^ROTR[?rZy[;jG,#.WvYuLL?M8He@WBbk:yzlt4@1%-qd(OkVPwaSpaT]JWgZt%[9gG$CMYEgBLYeSwAi,x6ka-g2jz:Jd4emOYo&g:HA:vluYPoS&Y+%2W*#!trQZL$FUbAl3jNrbOn3XC6GmUQT>BO3A/tv:w8[(MGdq@L=kEgKf1t5+lUO$g3p<OU!5H(V:h4zW$u0254Q7fRWKC&XqE=#Kh@sLXbiSOsN:^q(q40Qh#]P4FX)S&)/TfMGQmp@V:c;If<annu7oJYVoppW0;^MnhQU6<0^jwzvLJ<pOV47a6DxQ?Bf0#1=NbcCx&HX^3@aIbK@W!%Oz6fA/%%>oSm4k2*Q!cPxlGjf7<j5>d@Txf4LtPz:0qU=Kb=wPBn&kygS).hSA?XkP7(gHa-1YiIt,t&A5tJ]0BCenqlF+njf-&kMub7OkOT!cDd>N>JEgm.uj@R5av]UItL!ofF,Q)*Ihcn(OW;GbBNj3e0AUSI<VmtgSzv^fy?#@#jrZQ#R$Q<@dmac,sY^42yo?CV(T&q>GnEezxkVPNIByVUV#j>MYz$T+%IJzJj/^k;Se1-%2d8FeV=@V@5m2&<:yu!2AOu?9NH*$MmyFh=K+2+GLRtqxV<71!J3Xt<0hU54Wg/9XF>vn+6]U!eI=SNlg#OnH!FYOFQ1<a9N)DFKli<,&Y4aDDm0gCCkzAgOHX:%oKlCzSUxbUMAPQgtNjQQpMjAo/iC+JnJ!J2D0M(<8(<>w;LmIRBu;$v!$1$yZ0!s/RGBz2zL4)z(8zmxY,lu;%j9X:0rw5hTw/<us#wsEZL3,WW0)$Hr/TesHMD*CKCx$k<I2rg?ZDbV)NN(.+sDIJ;=lujDVGq6IYq#,bV2fhou5$e-%rFlB3YGy:9/yR2EX0HkW)sdNx3R(F$O*=hBpR,/rDp>9)(tPe:tz2R5SAlTc2Yod3.7?OD[>sZ8^A1<eqJ5v#P^EW*[)sJFqhtTDu^tMMZWm#g$3z9+^[uH<$Z*fC$#K4PVkB1/]lW,j*-*yM%dYzn#W)zci(aY3fz,cC$CsyD?pV*WCa^^EPkCnXU!=fL9ZsH>:7D8)Ik?/9Jp@hF-6$;y+SU)u+f-fBf2D3gX(dSNg]L<LikdXFuE05)InMu9J=RWJ^E5*LHJWtcR,^0b!SB?N.nZ^-c8Ers,$yST]7YQM0>YvNs%sq7d4>ld7p7t<zEOr$RwW.r^PBG=Q]ZWb?[U(tM<<IXbtl$$cTEK)Ok9eal)91U*,,p3ziOs)]UivrEp;H/+ZjWuD!EyF-7U:c3SOo7.ySot50.VZ9878K6gsMssRcJ2IS0=q%M,iaE:(CMZXK%NsxAm-2K5mP#6DHAsxr0Vn,8r$lu(N3pL,+shnJ:K>rC30tWLW(,GmLas5hlxBezGBgDPhp<O.H&Zk%i!he9vAD)mHA,B:lRE*<VP(EWKU1XAgBpBG1Cx$;=BfwTrLyZ]yF(8G<sDSEFWBzvwFpdv/qZ<DPVUa<hL7Pmmug+Mhd=Cj86C:dAe><:3QJB;4IiQ-PEWv/DL5:h9F,l-8LPQGF#Oe<+fx8W=s^.>2WqvF5LWDjVu%fKVHjXmSI-Uk@u-SSDXWmGU#O$[j-98Hju3Fk3Fu!6(JH8*<k6VdtF-&Efz)F%5A6Y$#L4VllL$GnVF/0YmJH!sok6V.-Nko5plEP1QY^tS,/Rp[PqwOYwrZki6sF8IpWhx=XATtyfBrk?YC#5(]xl/^BFhK8Rse5q#IBzorYu#,-#c&HKNyL@ZBF3B#Qj9e;O)3A[HmHZ<dPrWRxHZk?lOklPutC2:s:ZM$7@f1(2gT$.$]iolLcE3igN%s=h3PFVganS#0o8@pQ;MA@Nd7EZU0(K:q@mI7ISd1DKdNW/fR[+b3mO^x.lqM47UkpUYMfFAmzHJBuf0S(FOo11Atpn,Xdol(t9d#iW.O<^d#%EZr:]H;1AK&$(Sc6iX5bEdn83[+RK0x.qyz9yAnHZNWAh+1ZRL+/R9OxwI.HZZZNz^JJW:ggu28%:gS>9mqs(.a$2!00i]KYBu-2mBxL+7]a!*wpgTjvrtql3J*[?!jL&DXRS+Jg(iNz0gXYWQ0R9RBTLJcek$1HjJHXv;3t9.JJgq^$=akLnBLi]smSDHrUp+cUxLLntYPK>X5t9d;B.b2VXWe>lIdSH8T%#v($DzPPF0%3]v0-8HfW@38GmW(iVlt*(N2eGgQu/+<iJx*D.2SvB@)VG+MLpGG=TPWr)cnvfEMxcBUiky&OgZ5OtBAt+Yl3N+?QM?g-q=@7[Vo!*%4WcJOXp@(NDt[9@$O/N,hy9RxxkU;;LSTqngRVsuL#F^za9c%<QlL4mXf$;cU>66mXV3VErX&0VxDK7r5T5f>U!^UiEDA]nuCFI0rN$<#wqufujxLnK6g%,:x5)C%2gK&IvX>a2QA5SZxqT.Ozs5L(:v14;k&e7F7tAK8%$8[[SKKr8g<Y[yX8?Voye7#raqiLgMyjRsk[3LyFWkpfw?cAI(2U9uPz;F-Y0[wrSxGcDXdvo-CCZMDyuqsctd6?4>k@-!LJy^92hZUKvpo/7TZ]pz$YdM]p.ZKT<(<a,m;nXzu!6.eIkPEVu2>BY6fGO)k(g=U7trt;)cuDgX$8l-zGE]F;4=g8:Ie-,!-[IWxkc](hF[fDL88Wx5WOntN6W!3NXQB9v)#JyYl1:H!E)jtQqGy)Xr8WIlE-mdSjc@kG2KLkX<XBw1k&/NgPzuCVYx?uL44HIILMI,xqznYz/&kvLLoTIanE2ZLnTj9K(i(zNi>(FyB(/t7-bz22!T)5C1/q+SN6?tv-a?oZJe;M-8=Vfkew6.SPoQFyTvl0%Fq7j.5F@Ek,C]zNXjZbv-i(Z%Fsp[gtXF1c3Y<Ru+hIACIc3Fqdt:Zax=v#U,I8&vBrY[B5o<Wr<G!ULB%cHF![bdu*,4TXpt8:F3F-nXvoY!yAc-MV?2mZ0q#xIRiu7E2ZkiBuJ9chXE;bev=*5.rO$Ab2c;btL:-(UXgVrWOeGp]td<MMao2W7269x-X#0zn3Ym#2QY!6<fqpC6Kcb>=F$kieMc>9hYC]!Z3ms%^b&++;rGd%f#RVAwpQj/SBp?THC6JtOVyrGme[XtI6fIzmGJno=<-aZqL+cHtNc]pfw<h9tISdUIKY5[lAHyaN$YktjF9?@mK570dLQ%;mT!LStY541:u*!DQ$u^^kORpwqg/0f:-K)6?)p3/.GPM&vV?CX6f64byIT57MSeYH+ybUB#$2!0;w@eDq1IK&^Qnnmuld1MwV2h?IV]0HBv+XsJ%.sP&Me-aLy3paJAs$8^XM^X)L0X#Z-H&^Yl02iq#x6[tH#dM20k.6EXhdRzxn5H0C]QRsCA/G3Y$R/h&[]akD3F=XU@ZliEj7jxg@IxjGSwEIC^KNSB>k9yR8N#cLSo@avd&r3(:O+?joc+2R!-9b3i+02&MXJvMq9^gxEG03/Zqkxxj(<xR$ETflfZWQYll(gBk&4B$B?-913B,Ojw]h]:ysd+a,]wlSNu1Br9DlQpob#F-2sM$KqVL,FWpb5BuL.:NkER$yUYh+#a?PwZ$oA^E=7i1=*Qa.Qwa6bImT$$0[ZdMIZP3;z(RcCZU!q#/+ie[Oz7PUakbh,y)0uhFiOfSy2vf3*^gX9EQq;wO<)2dW<OB5LLWwSNv]6=0o/44aU&Bd#iewmQ,<gY)T%$5WNl[ebPbZ3I#PK<;1XtxXeK.gy4vZCK^SLxU+@X/p[EZwr&W;Z5[GYHB,qTrjA$pQY%H[aB7rrqCLI%[5./r;c4w-5(BW>L2DWA>W7m%tU?P[b/x]^EW5m*7LgPwO)bHGZLjzO,V[w8bXZ(sVBPIs8QPBil0vR40t7[JyN43@NK*5mvbF<qJ,LJTL5j##mB*)Zxv&eA53nGVhJW7B6GVw9gB*)aIdMA#OS/YefJlPvm/L]J;eEb&n9%nZqsTTtVReshkB+Dd&xGW&tC(j?<i>ULUQ@(c<)08PScaIZ[psq3mG(P!Wi(YnEpV9i(U3AfsKb@lFY81IYAkGZZQa/D1(-O.0b6F!pfu]X!Ed!k8F:zv/)2G*>*7-TG$fRxbtkOE#Xx;=@L5z/0Jk!tNMGA+ku8lr-VBfnM;ziY%/<D]:RlLeBp@<3<IV]D!gRs[qI;0gfcvTML5Uxf(RUnOYI![,WE.gUFW?dONfh?NmgT4/Hxmk^8z[j%M,Kd(VjG4=<.&@^;BG?mku[7o<&HJ;%S6VvIbSUa%ib,&23w6;<&jFc6:XSLCBT$LSNY7M$)4W<!c]3trAdQ,UF0Ust:uTi<Bo(QU5HJ),ckvt<rp,%*Ki4mYWkWC>CD+e[#bHOdN&iglfPX(gfGUN,LYPAOZRsgTFR44/kA,TTLPRYEC$%+$$%S:),ey5UPS=n-C[Yp:ks#@Mu6j8/IUGqesQoEKKd/nTHiS&dKl/Cx#J[?TJIzuSe?jXHIcEhaHN:*GMByen78+LPJ-H6SBEXQ?=pe1Ryq&wo/HTR:)Q#pWh7W/7vQR^o11T)XIG6+L1-3O8nV/Vt/8b[j+N!7!Vq.tXRqb.vI0rT#g.8V!6$p]X0yZJ14I#7kq#3fqvPF0^Xa;6/Lw$X$iWTyNc.)-nZ$=S^D2<8u(stxz0=Bk3NDmXL?fnEeG$3]U#c;d?Lw*/gZhepo%<aOAJTOG.!f%N/XqglygJlu(A9oIRuss?qztju-5(l#M3vl%*ih&Bulc6r^RC<$x%YkC$KeB$elpo38S7ejrM9DH(PA)glNw*[<Lt>/01r/1fC#5[xC?A/%p=Whp-9:!#fEdbJ-d#1LlOlD:3m,S&QQ,7ku,(7uAm:+1->GT!tbGaRK[YdTqt!%FPo8dkJ!fM6G%25:AM9<C9,p1Q0NbHI3ub,U(9L5G0NY)b%IELgA&?QGfvE(Zxjbr&Kd)cvL4OJTJcmQoq8BBivKAKQJDs:Bx/wE<C>EXaDf=j[p0?y8g?&s6B77]wVm](Av0zm6*Oxu+kD,N!Yk.p6V&8eGWW;Bwx7Hqzp-l>XD>^pL#$l%r+*%13D28W+P<Z^(pb7dtNi4[hc1qRwp/MzaD?jv8EBBt,0QI63N#,Ldaj1GuNxmgx2HOAmYGjg]AYC0[#x9C.17i8G/7Qyjbg0a+b23xHF,yeKnU8S^aOZ.DHG^DR5/g5/<Qhg-c1M<2NEO4CTNpIiBnm^=hNCA)v>Rkl2i9ShxSwd7alnpN/+z;*r*>8GS4T-fLgPcry,dHLXSBPHft[gO4?chr-va/xH-qr,JEObgTM6uZ$=-H&x]@a!tfDg2F.Y1WI>:BH)03QrXvD]hB0E>vppApVZ[@G^KrJMUDTI-nBuhKT$;t:BATJT/A3NG7U%5gf4[7%ws/;yaWt]&/P=T.3E;jl^.?a6vQ(qE9QDeqZNaZ%Tk</peDM(tFNYlF<xq4CyYl7?#yfYlq#L$3rU1[M?P$qM4#:Pp=NgdBcKn3g/u?7Fm/OK770aXP[S6gXhBqM&h3#12CSkh7G!2tkE(XTJPa,Z7uyeEUiK#->kNB0d^v^<K.M]]pOh*:<uhu8>gu3UU,=a<OEBfM3u/n5ckW4;fKLQ!rZy@cC]wrB2=zrfHOO[?1jd]n:%B)]dHAdI1iTN7((lpqEeXvbTRIG2VaBmAa>c]9HNdP;qBGl+k0Q93XV$@T?DF:I.(zAiQ(JdMKGK*aL;Bfir4<qb?4X)@5>+@v>1hl^g3XZ739Buq1=vBX9=LBeDeL8uC6Y%CI7L05wx##DOyui*+9/zkyPjC]>yp46c5i9#.&D$ad&r?1SJtd:XV$Y5Bk#]1rX&trEUxDAbCs^[7UCAot;S8S9bySz^lalUnEXjQ@#9;WyXWuyZ<3YQp&YMu(-MGc@pZ/WNPM:bCpXp>j=A9LjR$KfSPG&M1cA8aMBaIGW]Iiy)kutE<!$D&N^VW.I^xQIezC[MGuBUi0m3mmE%$sxTAWACKI5UFnSChyKxrvSQ!a-e[te=Rjts,F5(NCI9&sQr+cYmFl<C&HyV&A90@Xe)P.L5Ed&RRO.3MnLWSgWq66Yp1PNlGRGuvGA#LFi252IG63FhQSRQK-IR<u*GdmV%HUTLcG55Z!ebcHG?SK-OC,TB=],Y8uaJ8A(Ptayk02?V[nwPNkIerlwwMGp,!hM$q^S9uzZG]RzQj%$fukXF2b&FDV,Rq;K-v-F+3x?S9*Bjd7vw>A9>XAw/R@ADeJ:N/Ku$,A-(aT-iQ1F(GfERhpZ([-d#Ws$wh-ppW=?)IVg^,AtbkX(E[JO12%AAu#ue<CJsJAGXSQ^B0^5V3pMF$3:?p5)UyW>Rs-hHNkPuXM!?GRionY]/?0k(M4T^DW;:/*/L),s=1s<@CAju1<.z96JERJ>O%kaAJA1k0fPxL$Ob5mE7kp16A?Wq?75zt?yfsd?L0c(;8G+<5MfAh?bO?7$+Nk8wWJMU*ZVhc*U,7+)uNfQ2>Ax!1WIWgmWlIL/I,<=W0F@=FZAs.ed>!bst*.4(ww5@1l1asIQ;d@!cw5Xg3YQ@xz]SsDy>JC2knaSjvCUQ8HN*;XDWGkbD<2J!NTD*sD$x4/ma+j)F8:qeGzpT:G>aOSk6b$=QEHOp*XMH]fw0d1N5^vSCy[2x$.BtoHo%jK!5ur/QbdyFU1&jeu)A6%QLXSWG5A5.Jxv/LA]7R1zt;cV7+yM;v37MA(Sy<u44;;JAP=A##V[BP5:Fi%r:vD(BY2JvR#ecEKfJes8DAnXB1!XRyOIWWQ[-ESuuoM50h,3fxrxsLr$m#^DXNxBcY[r/lGtA8Q[N3Oke?RuEU3POrWZ&a45?n=$-P2T6kRa;V135?X=D(+U4OiUG2EeXS+VdVA4xIRkempHOy]GX).];Es$r0=K8aq#U0r2$7WeM]l,K(iB@>vJF1?<zB-:$^d/F)S$zk*w-)XBEgQXkvWx1?0XTwMTFrc3ONhp7mfSE?/bPb0(X+&bjAP:xvA!WCLykf+HOMVF6DaixG+3MxKwPytvR#g!!ch:P&FOD^c8MWanlf(#icmN85!EtpTvk(D.Le3O),2nn.SP8ru.*p4Fl2-E:A821g0L5!WXP,3oU$AnjLR5qLxvHw940M-0qXsosu?GKbuCP=z*5KEPNi?HN0i8W3IB#%#Kd*rBQDV]h(d-EU/Qbx>FQGo(8D(Hh$3zK;BB9jHJc3Y9IBrZdjs>%cX#g-xx@A,cr+Fd.(m5);y(kVGMa!9^Bg+=(O3z@p.Ygm#vJ;vrLmg<-RG/gADNPfS(=KLa$@T[QO<)]HNrSuMxO/eeMGTb+d>ur?tPMg,$ui,VW;zuRmyx)*k]j1kJcNYCcoOVXKnG,3Xpcrlh(/WwbHNudr#>DQAU?e%29?N%jgEuur;+QSL6OCzu!<&l$upA+gXkf;:vat5PQObarVLOkI@QKbQJ(;Q-s$eGi:*9lQ]mFa)?z1$upf;fLqdZzn]38wZU.0)BY><Ta#+#JQ%9RTyS1)M#*S-(ui@I0jxM0cScnvgA(E1]Wq).,2B=y<.lrju0ODj0&Y2FX79w#],LV,Wpa,)CLxpA]WMV]4LGK^eIKG0Asq+dbM%S2hul7EjM/(%)$eH#6!C-UA*SB7r)cL8R%-C;^qF6620kmhNu]b/61,yb&L76>^sG*+3BGlu%SuA0dr^^wO.mz%x$N$-0li^T4XsV+ZGy!^;f=nSV%?GaYIz5gkg2e=5-)kXvvH$R/7qH*z)cp==$?xVW0/PmnZUl#nSsE.aL-!e1vhqj8F2]pZZGe7KKZbTyft/;($Ys-U#AURl5T-^ISs,i.DHs717044RK>@<Bln:b/CJI2HcwqHo6^7n;#BB=*r#it5P>:4zvw)o-Km)lDL@>%.lWgd2Cx]6Mt)LVE5zPVUk4a%fvRN><p#?^ABZpD!A&>+RHhqP]D!TFDQDuTot*w3vjqN>L6-&f[Vb3hYL;AlVe/RR]7RLVhZTzGJ0<?dDAt@U3KCnA2pRWQKDgBG2xSqqyAn4ivudoAe=uW?<NvN@%gA7@OX2n=>F;e^j0,=A)NX,lTsFdn^Fpgu1g.qOYU$?&L3nb9DJjF0(EWpZ-C!&*fA:(&9xD$A7YQg]Xc2)^QpyzYd0TcMN1T!sjL43ru!.VNgs^:j+!KaM6Mj6uPXB0hFV]X)yaS4eTL@+q^vgQ>wX8;DzM4n[gCAh^/L^eTMyn!rq74tTM,El6aq8DHEypuJ?a9P&^4@4wjs%JAWBYvh:A3VMQUxY@WAOX;vC-JYyAEX9EA.nS/AneM7HmMW8AJ@GxpRJ,89!=P1zlf!PDd8$NK^*zGgW&?)M2NTCF93NSpTr36z+1aQA*s3Zzle;tAWBL]pXf1kpR60)BJfH$R$[?w2Ce.lE8CFeU25jexReUkAm,=,LO[8[0aoB*(cjacczg:/BgJL,c%F[l3mOCF)>=ylU6I^[B.fwje<]c4B13W:U*cJTuGJCSXpVz1l2ImnRVu/B,wz+?E]E47Z)lL#b9;jdC7.t<sT*nUMT+?hOOGehHM=)uMUBFDu)[bW$fslkE]7..Xfg-rNuJB!Rpe?Uq%NiG4IC<VcEHMODNHl?Q)3r!v+0N$Lw&g1H?ZOjA*W6HRKSeNK?(Z[FqaGFmbr7kc3OyJ8zFcHBZVHutB9(3u]ZAysFXAKh0EPysWvWRs6ZN^Xkd$$K^RAahaYGP#V&sLLQp?gu!4MIXfct8L8!Vqp+99=AN,ApWC4r:A];FUvliL<&M#0bV^4E^r,yFX/Lv!sU#&R.poyB/,e&>Hj**y9$l0GmLR]-@u&+cS4358Udt4N/F4v1*.=(Y#lAk[G77<x?bY5dQbbbaOpaqlk9:RKx8Kd8FbqqNh+At4f;Q#V1V[@yA#Hl<MC5$pTaNi/xpv<?b(bKuVNv5$pse6tWS6wIMN4$JsKfqD]KhO)#JY%)+C&)C!f;qC&qy0iJKe);0XV/3X081*Pd=4ZkGM7>w*[.-.y:lsWgf8T8ApJA!p/;3>ppuj+.mlPK:M!X7u2:JF/$Cz:Aej+^SCqsD+Jie:,xA<tfwm&Gz^fiju/-<)X#QoK->NQ-EhZQiq[6^Mgb4h*3mrp)LR4,.xAF0;Xdj:0LDVPZ$KN@kv-0(uvi2:AXkD&2h(zm(X26,ScZI*gW;-$8CP#Smx]SCuPo<gaXd6z:ssuEu*$OZz0lRY,.m0U35aAtlu4Am*r!aCOA];Q<4:4+/A&+(UJ>UvzLww$<6i3(AB)5*1S+LCRMgkK$LY>,Egwzt9C=%-nTYXyMsFi.x0L#s;(Ze2>*5fR;hvd7QsfB-0z2c*ju?#mGh3Q7@kScVOLoT;SA?hvV(f&;tfqx&$g1><gvcU;:0IL>Zp,*gnL[Tv1D9>sQW6&ZhHJ30TRlscrXgD+.0+c]?ajOePtL6mU%xWKa$KjnMsT+KFx&oJ15[%PjXf*>rnnVh<51$CsQjj[ONF6>f-V/vEBEx](Q:$-BD?jnhLzj.$roqZrL4WAXBeawHHZxm+XXkQe-PCk90+Pq3E+:U7dSNxockY<J%5x7:D!:VE(t&4>J!Z^2$cvwt!iZHX!.sj^WXO8GL+sT+m(hqK:UX4[J4(AWElMHuBw>6?m866jVYV]aKu[c+EYZWn,N3K@Mm421r9bAiD3Kn6gUWg;lLAO@Sw/!ryp)EULw&(<X8Q7B0P%bR$0bSXL[Bm1(QuRL+W%c3K^6f/ga0^#HZ+B9u/%[9Wy5R&).!C1KiQLt=YHdMl%X[$V/H=<IqYN$AP[eFWB0eA1KM!*4>T?&6FdQ,VS]ECsBJ%nJx>SC$uf!#LiP(,Q>2C!l-#MVul)6c$Y8d?)Q>xhP&6exp!2@KbPk#H2K9*Sh?7G#z@LWD$1VywYVn9JB+MG&F+g)]ZJc+aX+Dxvu1!KEKf:zrHZ;Gojk8L<Y%uE9-=545jur^5#w=%3LXb!yBP$pR/c/ZXn&7QOX<b@gLM.u/i<Ri3u^tzEATUfUa$z3NQ%t+pz=eeX*ncYWL2J!wsg+Qx8DHW4U<]B.XO26[c%xGrzMu(yvKE$ld0EuLMAw7hT.xC<HZW9Vk#NR(XN7RIV2?SWObzAQ)/BQ(a*#V#LkvteMt&?@.m4ykGsbe.4<*;tWISuf3kwT4A;Gf;pogUfq9HoSZXe0]F(3af.m@kYu)o8XL2J#;kOdR!Oo2%ALjEDvtD[?s.dX80gMiA=X1GYvM0>vA0:nB1rbWN3Fs1O*Y;j.$Z+I%iQ%88@DjrD(d>u0IehtPxXg<g$gV+*yR6s?ZL5GEJSOSoRe;Zd1L$T*Wt3Q=-qLm/XC^S<<QI$-XSjwiRr8lN=MjqHGXfp1NBwp5Z4;.z;A.3xsr,xM7B^+A-L6R8nFz0Rd*F[1TW;+5FWwoYFkKr(=Wl,-]ShgAPByC?,IBzB39[[Fwkb14A*$NB)Xp/xF9;we@6eX!QcZnrq:/J1PDbc5tdOaisA&<qnNKMGvgcT2tRo11;JfSoQK](0qhMro*RL(fTz@JlBqwY.tGK[z>2h^jm;H-P$kwF<>anu(EA<i6*txAq6XJwz.u/(T7GJ-xBW(ASWkKmCD%#wcaIkhu.E.6iB-9:VgycOP/zzyOGH93c[E[8hqKd(pR3oaiFu(PR.Ljl$USe:rX5/DExek$8=BwU(1Yz#<jCEh>aq5vlDWh6FCteTF.b^KFW;BDQSu4pFbGmb?9BH4!GX1(]Z1y;rkSROmz$^JgpkU6FOc;,Jk=pj>oe.ac))NE*nQNp@%y*9t.C.bS<OM2J0#3.ljcZ@r&q1RF%5h^-iQ[rvL&>hk2.iA?:d-<z#EA$F3Nx:h!e@*-gaV?t3CxVVslL9hUHz/y(s.g=sApLZjpwmb3<nRPtN*(xWbR03O%<DaBq%dA+YQWF@%cI0.$wS$wOaWf2QNWiXnGb(=N:/>=d=oPTT9$kczK.N0K9B*dSRL<!U$Xv*al$2ULaq*)%Bs@AL8nr,sSiS]LqLS&BnoaeT3;PL$iW(qK:?M2+pgn!sSs7V#d0xGK^?SsDmE-Xc[ydau[:oxXcHm)qMp5v&MU8k*SEZSz0fswM2RGgJQ5X#rhK4qaB16!WDNp@CP<JH5UxxMp+[?hiK[YtV1zE7#A@ONwl=F&1^/07VdDq[z=%)8-#H-XM72*]ckTv/+%0vQwT.Y5u-kwwBwaz,5!;;?My08ONtQ1I7yNLnRG<egksXc2(eOIxMZ)^plGP27Wq<DJcaewc0OO8gh6o<MW.4h^/W7XDKa=]xZQzgAy?QbjEU<]<NnJ*Jy*ka!W++CfPyVs&i:<.2GvT(BqQBUvA,HUvAg6(-qz[x@S6OV4cl)necj.DOR%KqqftCt!ybeZXFSU<I4%bfBStcR,kVxlFtlf$Wu])^&L8=rfG.[:--8>K^LEHz5NH3axF,Xm7pWKSuC2S]8(y,g9RHcL]Yrj3?Ka%#RKte[<pTG?<LB)zJsDD=8X@[T;PMshq/c(1yHSvWi(SsWCB?xqo!H(&eAX<qSr+X:S7?2Y6ydV%PF]k>FL2KC0lp$)7XUb/gf44VsgxL3pfemTYJjE8xqzMMdp-C:YGtB1G#w[%91I+a-pUo#+FQ?l!grI+MljMrWR%MX/Kb@A8ZJaW@tU;+Aks^p(AnG%DqwGb7xSqk?z@KCVAg6Lb.YToS5:FjCfQSiS%>Dgnfvhi]h&lWNF6JzfU8G<Fu3sAzKf<$XI599XkHZAssE+I5f2vDFp,Ywylmt5]vV@>Q09CKLEQ.TmLmW4yAK:V:Tn&RWAdofFBYw$5Elw4+1#Mv%s&97O<TdD5ALx5GA7ck9h6o.iuJs@yXvB^XBU51kL#TCuNj0scz(o5jv#?,!vy5dn&a8[+6edr1U*0I0pXVk=!I$Kyjpd?X.$.Pvi=W+*0:PrH5ZQSIxSsR<Yz#$KMZ.bQD2W6vG%-v=L]a>V5R=(IV4f5(P<%qf(U(flmA*VWVkra(LeztICAjg!QNge)kKRG7zz<VQ(cfJflNyFYu[1*C%O(LZP%5FcCDiE13.SgaD?wtAAg(KHc>tM.-K*pfSf2bCss1lL5Hs0wd4KeLguo#%$fM^e2#CYH0=G:LLhqUw/bM7YIV%ac=r?HvHGqZ1P)%^^GLHfT$e!$gRZlSH.i6y[X$#KU125EcGYx3dLbQXnO=<F25l+%r(SZ/ak@,IKVW/z6A;oV;qp&q:L-$6(sAQ*b9@PFDk&lpG5TxOV)=3jOLE<eKbe=GczrN!AGp[lect!7,z)D3M26G]4p2m[xLT61XtMw2KVX1Rwmz[Kx(u%nzzAgkTa5%D=FUW;lsG&]/usPD%2Dl#iWg$y^sC*05Q@tww$YpATpQuKPrNTRF4J+wT/I@RgsDvc(IQ.0>KY/ZdF2[K910S/1k:BxVXa#p1w;L>qu-kQ^X]-F$ccO(swc^3HsjcSIGZ0pK%w8fyHZ%v^k9eL]5$=tsf!%IQrKU0TAXT-:ik;EyNc[Pps:gzmWuRKs0W?#DgxnI4r9A:fe?]@NtG+PQ8yIMnC2vXYz0fRlX4V2)gBaTn%>g1=Ni:WNl2JV^K*Ygl0n>BwK^jv*0[zW8v)*h;wM]+R0NH!oO;=z2F)x:Js.i38ALt<9sFpSN(qr-RFv2dClf5yPcaWB5B)<#2BoqkNBdTp-JS@b@vKAaHhzt:w1y4y:tiS=.)=i+p#OL&=W1-6JL[E&NO(K5ur:)62JG)M<3R9fkVFAKmTO.jM9;(dB<.yj7aGxg@F#):#$Yo)$4F?s$3z3(G-O>A;0-r&BWg^$(k8vYYZ&a-+y..W>&dJkQLw2wNCw(;.TmX,wv-c?3%9%tO/rs5bC:@M^ROB#MWr0.wTw=D1B.pfAL8ra-0Uv-.8D4jPqGwcOL(3UkK>HZwL!^$rX]7xkp,Q?QBUu.w780F05k?Lvks7o6F4:zTIkdaHZhVT@0FEu%sB$gnC#HxdVv-/KF-9YDZNdZ^xUT,zvE9WKaG=Qxf2Tzi67MUZ&aa<RBx!Jp/)oh%p6ZrmDg/lbiwy@uK@cktQ-Ovdrb,LeoCKcxFwOJjK!nn[Zh4TZC+*^gz=>6JL4k+Tv<hMNMxIxD/*W)hYyr84Ee2i.QSdM5/9XVWSdX[=tG+OpOf/gWm>vW5OXhPmJ-h*ZrR,Q9-=xX>&WMI)G525JOz6Ns/W:Q%DHoV)R$-ibs%q4myR?=TlFA9rJGE$4lhjC>FbT>3D!UGsWB)b/$9Crg7+O4ksnX@F5M(YTy.tPGg$3Gvd-&.UA[JjA(HkieZ<*a^F)qIXBw*,dDvOHeL6$e=V=Wo.pdL1mKnkXIPyv#HvZWUz3zirD!e)IdpnzmVWrPy/d[&7JXmFHr!exhPq(buwvIG8%NrBS61GvR8M7b+tLIQ^bQOR.-Wc>I*4AiQ&-+WS@SRTqQ/LamMU6P$3G>KGAdl#vdq:S8h!2tdBfbW*Eur#1EsDv>z77+9;MY@o3CITZ@bHKaPsY7[FWMekV)Ys1BVTlXyk)HIHR#5uOJeH)YWQi>/D?)IiG;J.@fxZq,tj!u).?hgCW0VY1g9wPCd>!;tStQcqCI[k5uuXMZVE#Gu;2KKanSdZjM!.2yX1moPQ,@qW.?Ihok):q6StV<:r!-j$(1a8HCLuWciO8RN1IrjDbA8C@M0x<WKimoOA5jF-AKanZcY9a2sC%kNP0tW$A[3Z:Kdd%:PlJlX-5touB[J)]pWMOnhm@kPs$;,(48?8SDt0clpe3asH)3[=9@R0qMXm5Sp#$#&D[4vbAK9]/CB9cJV^EHUXf&YAi;8!)Rl%q@Jp$/vDnKHp:>bNmRh$L3W$UGbLeY+7WK,[Y5UXNHRmRXGIqXMoEvj,n3ZNO:P(h)WH?x)?tLy].z6h;6l3f4KU#jk0IpbRYEWJxMGpTwdBAQBVA-Q93NyR8G2K,t*aj+<<L5pFoXsH5FwF[jXP%CK&uuaPfESQn>(kJfaJPyK%$8p^:v9^!DXOSjSpv<=hG(zA5alr8?L$k<yWYh;hv)$B9YlbFP9<t7eDWH9$F/JGbL#=,zXpj$9u,,5EJB$jOAdW[:FrbzLF/L<WL#/aYXn84uZ/Y*9D/.<qU@IBqGM@91QN#nAL5anVWULhCvVAlMV/9-QU@H/qESeGm(m4qiJ4.)MXw&wrbIkM2WQ01g(NP$/E.4GCalqS+K&ke+kI!*qB7dG,u!jvPHOLG[8mR2XNyQYygX)d&5XS2ic2h[1X:%P8LSr3uEP8J%uuQ.DV/GOAWIWQmQ#c$ylsujzvy(uMC[.Uffy)pQO(<v>:UQKlL3xTLFNZ.>JdhdAVh=ZK7EUq#XcCEgNDmW^17jWo<q<uMDvpC*j*:[hNXQKru=)QoEZrpzB/+:fU!MikYluZP,H1m:0h>H3S+BvQ/2:v>&co5$Gl-nNVo:l.7@kG+*&-<4i]<ON3nDD2r%*y3gl[GippK-/hmafI/Wx@Ok+7KgN73f0F8AH@-6dq,I!$<:Y:@?lFNtOcA6kdJQ,8g9cjD1l8k,0fH,b$5bca<e*(80EV2hq2Op8n?&;*OsB-MgkXM]2kGNEzUY3UVoqzw]s/aW.lh>*W0K?92nL*-sp4#vFuDMb$xui*19rbiR(W?mDrXdFj?BZMSNYl?(YZ#@bcQ;m+lF/mkL-qK19vGNC0(:xzOh=RHCRE,p%/2:v(&Gh:tPyKCJv:@ZGWD$IfLB%0,AVU9kcYhuWNRC!%JH!x.m41#7Sqzs9v%HcnERJ?E8sBGcc2Yi,Il:BGAKyk6v!*13X:ZJ3Xr6TRjG4?5AuyCysDjiCbVmY?XvUj@I%jpnOy^&P1NHGyL&MsK8$5V#YQd]4v&S*x6DD85HZqhH(6i@6vCh!YHZqhHp4d9ARTvV81RR>cP$KdK44E&VxY+Q.O=;hD5@I8tV5lifWXB<@aKb7Ozugp[MBUBJLgN-6Y$@=;2V:&QgN+OiR%Xu2MTF3LLw]H5WRcTlI-fzCt&hM(sHJ[+0j&8gGKk?E$16BQK9C@Oaj>>QL36I^P0-qWwXcOEI7XUnw71MBm9XgdrMT/UgG5mvO$EO/,q9w.F]djRNks=1oK4Sr&Zui/.28Hm;C-GBQvF7!<[E?.2wgXXFrtYRY0GcyC*n%<Kx+(YS$(T1NHZF=4LHE6Xb&f%uw=oevbUr?GJcf50U4Ycrh0tdW5@*=0Teg5GwuTJQ8!puC>*Z[27iN+!eyUnp-[WUu4onY)g??M5LPh4d(8-qN1mr[XkAB&wEVX1ZJ!KGC+>VNyC/YSWYP0S!E.ubKnOwSX2TvP$8jFOO^Uyo(J$7eH%&)+Dk:u)=ce1(4-c-[vCmuFi!!o;DV,v7#Ow1A.cDI^5Y5tdOu.M5C5NVhF=,]Kw/R[^fDO-aC$DATsE,fQF8PS>CR?;lu[H?@paU8%O=,/hMzs1/q#n,hVgPpMHT6zHi:GbGF2z78AR,UgpV#n9X4ky)KczL6bV+d1:Zxo9shLXz(uYU$gtiXQ0<lWsS+M7GN4+=Ez1xjOX*7A42fPGkalEcdB]4?Ctd0:>OdMMSCBPQOJO+6C7,4u0J!dr1h2aXM*?lHEL>->Htd<4jqDc2pv*u<c1Wb/qucC!A3/C.U.fmkO57zvMK#R;Y,N*@g%Y2>4U@-9G1s4gzsiVZpbG-&VaHYyh3.QnF$1qmn4IK2A7qv8TaNdV8ZKPa;b*Gh!lciQ3p[g@gNX5D@Xn>bEv0sV*YCu=yh3vg3Q$^Z[Vh;YVc4r1]R%nqlv!;(ZH3zAFz,Y>pG2u;DX/1/dcw<D^$e;n-g3Dhgh3wQ/ZP*RW>Ap,SVo<nkZUHLD,d=D2itGpj(IekFIpV=I=ds?6HMW1aBp+>Z3.#ll(IDz7DxXCTW&>IK%?83-XoUo%(a^bzMybaJ#Oc2RHvQrClvpUMwM.8Nr#OOwIh#!sA6[8=Ko?B0NkPpULSWeaL0Bbv0//OiZQm9EZi8(OypbsOFphubd.T?kk6J/JU:>RcwY?@gXUcloXMH#0.mX2l2Np8Ie<xQRu%(#-Wqd,ibKV$ysYH%7V1z,zyL.<&eBLm<&GKyC&ney]A.3%*uzt9SW&T!DG68*sTZu8cWx/5=aDc+3!jm^%xC#a;X<b/(IjkB$Xas+%C]0XpJG%)!kGu*ELA&Sdhy$yP7x9Y=.m8VMFA6=BL2Hm9GCfMvDM2!>X+&m+z5mc73.a%F#=OgmGZh&<Vv^CMBEkoYA6iGHLz=t(ybOwzW-Bp?yh@/P<qXG.HpW!sXDCB#u@L>Lm%yLkMBsx,XN?2S(c!9]AP@HFm44FopTK2Wk,]8!xhj?5/ZPrzV1Wt&G%s$!G,!LOLs&V(p6,>cgkll0J76[2Wc9*?t=bAKxUbTbA0.Olypop^aIlb[%2=Cy+[zx0MYRF%y8@q#IkgGVL$ftN3nT[MWyHGg&w=PrrGS2OVg59hpocobR4D:ZI.YBoE5K/LZ]ET=XXUP%WTg6G4y=X%u&$zBrWZ)zk<U^VpU#J18p6YweVtN:O0SUpX?]n86qqIfX!c0>ApC>okD1AQW%v#7h>soKDcoyVVrGLTbA$]25<^bwIecjLD$,V:pnY=ur!(Yq%WE*LJHt<hV1OWnph,[/O(BLg.ja1kRgG9:.frC?p486TCk>&J)4aa.T#/Jnt=:piA^*V/A[DWyLY;X?QU3XPC?cC-BOIv$/c[;F-ot$(H:<*?A]>pjv#3ex7[Biou1HmHYwXH<KdO.EsElZQzs=@pC16,iyuV?eRC?nWg(l9TgQzA(V8D@Y3D8mcXi2&7L%]szbyNdOHSR)tJMQv,(y8TrXT9&SF[T:$Fqn?MBs..(nd]GfLk(A+v+pxOLEIYIK>rNgyAMhZvBr-/Lj[doA9*uJr<06,nUcJ#p,M=LMeaq%#Rk)$Q;)67HG8yuzm*E(Pr0Co&[Z582tn:IX1j0dO^V-6L2Mq^eVLKxF+6V9fE^[jqWy@su?B^lGDML%#A]3dIs9BCDxjTbPlyl1ca5-$0N^xt29[SEpO?qWWsVib,E:)iik*L8/Lm@0ix:37RH(Zwv^OOy$nbjaIK&aCxqi,sQyfHP+y;F9(ndq*s>zC2e;a2AC]/XywqGI1Y:vG)(eOJ#fI[nN%[xj.+Fut#BhdxSY%H?3xB-P?19LK]9)wa-C;fN#wM^GkwS-#tZQUp/Q@?H5yiSD7HNykfV.YViKiJ82F&[30h7N?Q(cm%q1e/xb(5e$OrUBU;h-(@6vR^DW)P[xT%D94gAkYLbtOhJZV/US9IkQ1%lbtM^lkP-@bfL9eZ+pz/k6rNHNB$@yLkC1yU79oY(eU8r;R/+(bQyOGGAY#!KY,-(tO!Y=qr3skbKGObU)Th9WBka=dDLR2*GdnOpuG,;0PW->x<XXrV:SZB1l6e!P$X7HQ80FsNvi:XbPdP7AF9l-y[WaCB-M9zI#LG+L>xBKxZpxQ*XG3BM[)CW.=q8;c[=+?bO4,cTfu&wr$m,0p6P2]T%eZZr@B$RWPoGBU+1tilJBz?Xql0/yaY#b&dmHEYNdh3Bv:wQV;v]BVEmKw!^.Pr&Mxy,XpCyaX(J@S0)LJ&Y&K6KZ/T-kI9XCH/g<yf<,%Vlyq&z#X;:6AL?>5[r9zk!IQ*Ck0/Fr2Q-fOwXpJ]Yz&*:jQ[[-AW;9d-HGs!^K=<Y;Lg!h2v>iTLDGsJk2B?/oETS%wQLzsA2cRfqN.%Yf/@8B=B3wM5hk7vDsY=&^L5ECcWC/i;C=eQ1rXB;Lxs*&2Ipk*?$jDOI';

// Themes as base-85 word indices into WORDS, one token string per campaign
// level in LEVELS order (v68 lever: the 275 theme-name keys cost ~1.4 KB in
// the dossier, measured on the block, and the engine only ever reads one
// level's list at a time, by level index. The two 'mixed' levels — Master
// Forge, Grand Forge — share MIXED_TOKENS below). 2 chars per word, no
// separator, decoded by s.match(/../g); charset A-Z a-z 0-9 + 23 safe
// punctuation marks, no quote or backslash. Regenerate after any dictionary
// change: index each theme word in WORDS, encode each index as 2 base-85
// chars and concatenate; decodeTheme(THEMES_ARR[i]) must derive byte-identical
// to the word lists. v71 lever: the 287-entry array literal became one
// template literal, split on newlines (quotes/commas cost ~1.4 KB);
// Master Forge (index 11) is spliced in and Grand Forge is pushed, both
// as MIXED_TOKENS — new theme tokens append before the closing backtick.
export const B85 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-./:;<=>?@[]^';
// Base-85 decode for the dictionary stream. A full 5-char group is one
// 32-bit value; a short final group is padded with the max digit (84) and
// yields only group-length-1 bytes.
function b85dec(s) {
  const out = [];
  for (let i = 0; i < s.length; i += 5) {
    const chunk = s.slice(i, i + 5);
    let v = 0;
    for (let k = 0; k < chunk.length; k++) v = v * 85 + B85.indexOf(chunk[k]);
    for (let k = chunk.length; k < 5; k++) v = v * 85 + 84;
    const n = chunk.length - 1;
    for (let k = 0; k < n; k++) out.push((v >> (24 - 8 * k)) & 255);
  }
  return new Uint8Array(out);
}

export const WORDS = (() => {
  const bytes = b85dec(DICT_B85);
  let bit = 0;
  const read = (n) => { let v = 0; for (let i = 0; i < n; i++) { v = (v << 1) | ((bytes[bit >> 3] >> (7 - (bit & 7))) & 1); bit++; } return v; };
  const count = read(13);
  const words = [];
  for (let i = 0; i < count; i++) {
    const len = read(3) + 3;
    let w = '';
    for (let j = 0; j < len; j++) w += String.fromCharCode(97 + read(5));
    words.push(w);
  }
  return words;
})();
const MIXED_TOKENS = 'V4MHA4U2U,OgPHS]YoJfXQZEM2I>InJ4D2TBM3QhJcJT';
const THEMES_ARR = `V2SkOPEXC7K;JfVcY+V@D3EMCmP<P5YhM$O#ULGzUWMdJKH^K#ZFS]T5
Q4P1PnVWU+I@MJQgCyFWOcE8BnJQCfVGWIS*P@VyI7DKN<G^D*C7SfUzS(S/DTQQMH
GgDtCIIqM,W9B5Y^JEF6K,E[QSTtJ2G7J7KsPqG*UaJLOWRkOJP2DVZZTqYyGjHHJrL?P>A4
U]OMV2G.NnEjPbSqQdJaOuE*NOUjN+BNG>J.X)T(VBX2U2
BpJ1WOY)RlS8L/MAV:TBESQiIXE>XMNrD5N2U:WVUdJ5K6C0Y.MlTJU,
UsXiO.B8G5QMKIYHI$K+BqD=N6SeKYT[EwU>AhFkPWL8SpQzOg
TGYiS-B2T6W7E$R+TqYyGjPJE]TwP:S&CdT0VUV!GdF5CbS*I&EUPH
CmP<ECM0WNVmHyJ#P=S7F=D3M7S^NtK3HWMnR5ZOVoK$S]
RoUbY*EPVUW3V3I)JOKMC!T%EQRpTJU/V1BZY/Yo
I9SxXhFiQFMkVKSvUiTQQeXTDGJ+CZJfYhV2RoU/B%CIJ;rV
XYSnNfXPQcW6K/B2OVL*XQXGKGP$DWH*YTFSAU
I=XTf(O]f$fvMkC4Svf&f2f)gCdaF6PqJEY^B5f@VbTjJ;f6f?gDDXc;EKgAf0f1fyf^
Y/UbLDJOEZgSgRUGD:JHgcgGVUgQJzgLawInYbgFgaTJgYL5gZgbgEgTgUfqfrgObZ
DsMERdQ<gkgdV=gqFPgvXIVRYYJhgnA<S2PzKDB0NTgxgmKwgpJ4L#gogjghgegiglgrgwgf
F;S-gygzg0g1DVg2g3g4g5g6g7g8ffg9fMg!g#g$g%g&didjg(dBdcg)g*KlG6SpG#V2
L;OJdVdLYFg+g,dhg-dHdNg.g/dKg:g;g<g=g>didmf5g?f2f&g@g[e/fSg]g^hAc<hBhChDhEhF
hGhHhIhJBAhKhLhMhNhOjEIvCThPhQUXhRhShThUhVhWhXaxhYhZhahbhchdhehfhghhhihj
UKEPRphkG>EjN+U]OMV2C!hlhmhnhohphqW3fRhrV4hshtFrK*d)huhvhwjFI)hxhyhzUjNOh0h1OuJad8d9SqT(Pbd2
IDBva:E&Kek<KZD-E[QSTtJ2K,IXFMUiTQk=ITi0NjA(Z1Q5nEPTZvZzW<JfN=a2k>k?k@
lclah/i4WWSjM,W9HHK,OJB5FkOgMdJTT$U]U>FOlbNTXXSwInY0ldlelflnlolqlrlklllml2l3
NjT5l5Q.OHEYDNTXXNl6JPA(C7D*I9X=ByBmI-l7a1L4DTQQl8l9l!l#l%l&l(RBl)l+l,l-l.l/l;l<l=l>l?
KVT0CdS&TGmKmLAzSwW7cjDfFHQ1mMLzmNmOmPmQmRmSmTmUmWmXmYTHE]mcmdmemfmgmhmia[aie>cyczcwcxc0
q2jkjsI>InVHLyN*W]jljmjnjoj:q3TFChjzj0jwjxD2j/jtp8q4q5U4UXKlJ0jEq&FAC=q6q7B=q8q9
l=C7DTQQPnI7DKVya<o>axa8o?o@ioo[o]pjo^pAaqaPaQaRaSaTaUaza^pkm[L4m@A,R%MHU+CyQgFW
U>AMGxEiFaefpEW6pFS@pGpHpIpJPWpKpLpMedecbneJpNpOpPpQjDpSpTpUpVpRT$QhSrDrFHTfUyeFee
P.jKjLUREJSpUbLDfGgEf@c;EKDXpWpXf%X,g3jMSmMTI=f(G*J2B5JOEZY*EPVUhupYb.gHSwNfc0pZjHhZhajaFVpapb
CmR5TvO<VVBYPvE@RfVob0GEQqQrePP5Q=MnS]ECM0P=quY<ccM7D!YQIWcZK3S^qvHlopqwCrSacYY6
YhVbI8BrFZRwFGC+SmMTQwIqacabCdcwcxc%VRjGC$qxqypbqzYinsV:GdF-T6S-ObqVf^fsdUc]dsdt
bQS-B2E$TwW7YiPHTGV2C!ZhZmZfZoZlMvPaLzEUT6EJq0e/R+fCB1KVQ1mKmLCdS&T0AzSwcjDfIqE]
qqIDBvD@NjS]K;K#H^JKJfIXa:E&KeK,E[QSTtJ2D-G7GgDtCIXTI9SxXhFiVbC$SnMWP&f@YvRTC;By
f%J+I9FifzCZQFDLB%C!V3QOgFByrQrPrSKzQwJLG7rREPV2Tjf@YXc;B@A(P-ZpnFa1rTrUrVdvdZdz
U]WQQdJaEjPbNOUjG>Ouh1h0U2SqT(d2d%d)d*d+d,d-d.d/d:d;d<d=d>d?d@d8d9d!d#d$d5d6d7rH
J(YFk[KZrWbhY,CvrXO]MkUiV2RoBZFTQ*L-V/R)Y7SxG6rYrMHmX,rNS1IXITi0NjA(Z1Q5nEPTZvZz
M$B3XIEUT6cjT0VUI)YiSpEJmWTGPHW7CdKVmKmLj8IvC&O#FnKGYgi5bmGmY+MUPPrOSNS%K#FrhtjF
I>InVHLyN*jsjkq6N7Drq&jtj/p8q4q5U4jEJ0KlUXFAC=B=q8q9q#q$q%q3j:jojljmjnouoviJrmrn
A(a$P-ZpnFk@XTJPKZQNByMRC4MkfwQFB%V2RoUiTQroa)kgrpp[QQL4f6S1ITi0NjBZU/TjJ;Z$Z6Z9
A^JbrqrrrsH8KPXGKGW6A0rtruq.EYL#FPA<V=gqg&rvNfohJFDcPxhaouVRCkbNEDQ4NorwT:bVryg$
UKO#U]OMM$J;J0gPO,rzY/UbLDEZFnNTFkFabcUjY*VUT/ZBr0r1D[j4r2p.p;r3hyhzh2r4RXQVR)pY
g3EJSpSmjMjNF;S-VRf@c;EKG*KdV2G6g5g0gyFGf(f9a+dBg)UaKlG#Y*VUTjYhU/H[P.jLURX,q0hr
hAM,ZZJrHHr<r=dNg/dKg(dGr>OJr?dTdcG*jPJ+r@r[G#V2Klc<KGDXWWr]DWW9UaCIXTIXSmMTQwJ;
fGLDUbJOEZJHgaY/gPrzr^gSUGgRTHYyP>fFEJY*VUY7CbE^N7YhVbq0P.jLjKEKgHSwKGDXIngQJzgL
EjU]V]PbU2UKO#C&G#LDSpV2OMG.Nnd+d,d-N+T%sAJ0hyU8XQYTSqT(VBQdJaOuh1h0NOUjG>hkd)K*
TGS-B2T6W7E$R+TwP:S&CdT0VUV!GdF5CbS*I&EUPHV2C!YiE]e]akaje?e@e/fCfDfEfFsLsKsNfAfB
RoI=L;OJdVg,g-g.g/g:g;g<g=g>g?g@g[g]g^hAhBhChDhEhFg+YFMkJ;XTJLUaCII9JPbQSmVbjFYb
LDUbJOEZJHgaY/gPrzr^gSUGgRTHYyP>fFEJY*VUY7CbE^N7YhVbq0P.jLjKEKgHSwKGDXIngQJzgLhk
U]SqT0MePbQdJaEjN+T(VBsTd4sSd2d1d3d5d6UjNOh0h1Oud8d9d!d#d$d%d&d(d)d*d+d,d-d.d/d:
ZcM,W9B5OJHHJrZZL?P>UaJLdodVdudFdHr=r<dNg/dKg(dGr>r?dTdcG*PqJEY^F6K,E[QSTtJ2G7J7
q0SpVRFVJlcoFnF5j^G=nvs!qcf&TkjYhZhLhNhOjajZjdjejfjgjhjijjGDjTjUjVjWjXhajHjGjJjI
jOJ+a:E&IXIDV2I9lJKZk<k=k>k?k@k[k]k^lAlBlClDlElFlGlHlIlKlLlMlNlOlPlQlRlSlTlUlVlW
e/TGS-B2T6W7E$R+TwP:S&CdT0VUV!GdF5CbS*I&EUPHV2C!YiE]e]akaje?e@fCfDfEfFsLsKsNfAfB
sJP6lbOgFkj8U4IvC&O#FOibMdUsG5BqpUEeKUP!JqDTatV/JcQ[IutiI4NgT@QhJTL+n]tjtktltmH?
dkdlJLtOg@g[ObtPfDYhtQdsdoUatRg]jFI)f&iGYFf2tSr&tTf^tUtVtWtXdUc]mZdXPqr%tYtZtatb
ddgPrzUbLDJOEZTHYyP>JEY^B5Pqf&tcjQgaY/gGVUY*Y7tdSpVRtfdYtglQgSthhkO#DXc<c;KGO,SE
PJE$R+IqTqdoR2agmcE]a[aiake]mhfIe[TwP:S-YiW7CbF5tntoC&EeQVPaRXJfI9tpFZC:V:GdCdS&
f6XTA(a$ZpnFk@JPKZQNByMRC4MkfwQFB%V2RoUiTQroa)kgrpp[QQL4S1ITi0NjBZU/TjJ;Z$Z6Z9P-
CmT5TvO<VVBYPvE@RfVob0GEQqQrePP5Q=MnS]ECM0P=quY<ccM7D!YQIWcZK3S^qvHlopqwCrSacYY6
V/VyatDTo?QQL4a1XSl3Z<FDo]o[a8aQaPaza^pkm[aRaSaTaUo^pAaqpja-BnPnI7DKN<G^D*C7Sfl4
fwI9SxXhFiQFMkVKSvUiTQQeXTDGJ+CZJfYhV2RoU/B%CIJ;rVg-tQr4rTrUa1DLrQf%V3QOfzP-A(Zp
f^XTSmTjC4MkC!QwVbBrYhJ;u>u?B>FbDURfE9UhT<J=Buf]SvUiJ+I9U/V1BZJfP8MTFGf%P&B=CIO2
u@Rku[K8coGKG.J+fznEc+L/u]UhO-G+V]uvu^O2H^BjvAC.J=Y7COIXf%JfITJhP&DGI9Mkf]V2RoU/
DQM]ZCInVWL]gFm4bqMUDbblGmY+StboUXf(I=MTIqCdc%cwf@c;DXO#U]OMRfgbYbZDbZgHKagQJzUb
vBF;R)S-SpV2KlG6dfdML?vCvDg)UavEp)DGQaVBITSnXMG#Y*VUO#U]OMDXInvFWKvGC7YhCvKaCobY
YiV!W7I&B2T6PHTGS*V:GdCcS&CdVUF5CbEUS-TwP:E]e]akaje/fCfDfEfFsLsKsNfAfBYhU.nsFZqz
Y*C!hlVUv;fbfjW3fRRoEPI)jFhxfKfZfYfQfSfLfXhnhohphqhrhshtFrUKsUCafkfgfefffdfpfqfr
L/c+c,c*c(c)V;UNEKS8RlBpJcXKrRGhv<FkT@MdJTKUL+ibicv=v>ufijTRD&DuW1MATBY)WOESU,v?
S-gyF;gzg0g1DVg2g3g4g5g6g7g8g9g!g#g$g%g&g(g)g*KlG6SpG#V2fffMY*VUTjYhU/f@c;EKG*Kd
P5P<P=quZOM2O.CmPvI*wQHdwRDiwSQ=Q*XqE#TuwTt<WFS7F=GywUGuO<QqVVHlSLGEL)O:W6MOI[Ie
W9wVL;Y&K]wWwXwYinwZwaIYPaCOY7t(u^I=J+N1CkW^V]uvG+O-H:O#Tkk1VkC6MEB7DtM,dNg.wbwc
ZfJPZSc8V/kgC^OJwdZmA(a$P-ZpJ(MvPaZnB@nFwewfUZNPp>aYS(pxato?DTQQL4m@m[Vya1L;XTMk
PzMERdFPgvS2J4haKPKDXIJhJfE>Q<gowgNDMST:whL#p0wiwjU@bntAA-wkrqwlgkUkwmpzOgFkP!Ds
RoEPVUW3fRT%fLwnj+RpYxG4I5SmVbYoY*I)jFUbKMV3EQj^wonsqzYiW7EUB2PHMTQwCdS&IqG7JLj,
CdS&T0czcycwcxwpAzKVmKmLcjDfFHF2wqmSmRwrc%Y*YiW7PHTGMTSmVbEUB2LzIqO3SwwsmNVUYTFS
wtUyOgUsT@YPG+KjM:N6SeB8XiQMYHKIG5K+I$D=BqEwRmeFR&AhXMO(G=W>QXYQaewuwvwwwxwyPWFk
GzULO#OMU]Y>EPbqgFB$SVRfFnM$K)NTZBwzYLLLBDBdn:w0eSw1VVWAAUKwgdDsgoQ<w2w3U9w4cZTM
OMNOG>xDU]O#UKW7PbhKJ0T<P0B3TzGzULPqY^FnM$QHJSO7KORcxFxGxEhyR2EPTkEjQdG.Nnd+d-d,
J;MkJ+f&a7ZljTjWI=QerVYFw>a+bBf(f2fziGfIa%B4J(A(a$ZkMgw?DGXTVKSvTQKBJJE9DUTjIXf%
TQc#KBQeUirVSvVKMkCZI9JfIDFMa:E&B4a%SfJ$gCO[w@TwxHxIJPA(nFB@J(P-ZpZnMvbBZ6Z$Z8KZ
EXB4n7SoFWOcaWaXFDVyN<I&VGw^WICNV/YbOPl>xAaVxBxCq4w]w[Q*Q4L]U+P5gbRfC8FrV4HTBdAi
lbsUUKI4P!xqByEeC&Y*EPM#SkG1npVhr3JqCKJTM$SzxreHP6ibKUNTGzY>XQYTAUKyACC!JpUhJ0xs
VuY)J1Q[N2D5YBh,xtJyY.BeK&xuJAxvRNC6VkG]I(GzK)H@XcKWZFUHxwJoNqi7KwU]XAB]IpJ:J%O%
xQxxN8YSD3KAxyCcxzGUAeQbS6MfPcSLN[iCFxD>HEi7D.PNx0x1eFP3L=x2jKTex3RQQuo0M?XJD^VA
r.BpJ1WOMATBIXQiNrESMlTJU,Y.D5x4x5FOibtpx6Coe*e(e#E(x7x8V[P#T4U:x9BRe%i5DfERx!Ih
B8eWRSN,G5UsFkOgN6KYXiO.UyV;L8SpI+D=BqaewuSeicWEn2wxaLAEeOePC$ecEwU>AhPWT[wyk(wt
T.NiV>M2pFWZZEM*Toc2VRA0EWLEW:wRQ=XqpQjnrvquP<P=P5CmPvD!ePQqQrOjgmrOIutiTHBlN2x(
s:J-VRFnTMKxbNs2g&g%g$gebhcoq0TkU(ILO#OMqcPqdxdwYqG#q6f&j^EZD:cYY6G=K!HPF5XvB;x:
J3KwgmWAVVNTgdd;OjtIIHcaqTgpXVMPYBJyK&xuFPgvV=gqA<sYA]grglY-IMwXwYS=InIvW3fRVUY*
f/yJf+I=f?C4f[f6f(fyf$fvf;f3f0O]BAgCf2f&MkSvBuTQf-f.f)gAk.WCA0J;KBKCTjf1fJf]pXnI
x]L(JWMdUWJ@k-K@ElT;n]kWibj]lolauqv=wDw+L+cGKUiPQhXXJTHXv?n^yLyMyNyOyPyQyRySyTyU
cdMnWMVoS]ECM0CmR5ZOHyJ#RiRVi@i%Y<MLUHN>C2WqLFXdH<RJR9TZUUEHTrL@I(N9R!q[HlP5P=S7
x^N>WqWvGzDUP,JpMDJ!B9UxKkU(K)H@NJRfVNUhk4YbV/RWEFC&M$J0TzU]OMUKEPRojFFrhtG/SVUL
BaC$E(FNQjcpylAlSnMWP&CXU;NjT5VTl>K/P8S]D@XIM$rODFymDhynYXS!FOO(h2C#VRJwVHyocfVB
CZI9JfRorVfwf%C!V3T%RpJ;MkQFXhFidvdZDLB%QOJ+TQQet6JJYbgWVbC+JLG7rREPV2Tjf@YXc;ns
V=gqA<gkDsgdi^ypBRF8VgC6YBF7D#A]grKqghUkDfA=B0YaIcyqgtKDYmCPglsYK,gwG5tiIuyjykn,
TzJ0U4Ivj8V3otn=B3IwC&M$V2U]OMInDbMUXCh2k&EFFVGDL#P:T<Y7ZSPaV4hrFrhtCTjEyrysp,cQ
B9Q,kVy8HFcScRn=cQk0n@H?V/O!IkC&EFJJUhUYJpk4MDYbDUcHRfVNRWEEOtUUIBJ%O%S2RNC6CgJu
ZBG)L@v<cZVYPKYtH*GTorBCTRTIIjMnVoR5WqiLV$T2TMKxNTc?rfc=c>YgO:PBF[SbH,UmE^RiWYHy
L#JlJ4RxFvoxP:jSGDFVT<rJjUjTjfjbjVjWjXAwE$jcjajdjejgr/r:jZr;haouovsdscsejYhZhLhN
kVn=cQk0n@cLHFcScRQ,H?V/O!IkC&EFJJUhUYJpk4MDYbDUcHRfVNRWEEOtUUIBJ%O%S2RNC6CgJuKU
y)rMA8y;HFcScRn=cQk0n@H?V/O!IkC&EFJJUhUYJpk4MDYbDUcHRfVNRWEEOtUUIBJ%O%S2RNC6CgJu
rhSkM#EKnpy<XIjKP.Koy=RqCnS=OUy>FPy?XAKyy@O%J%UKEPU]OMV2I3Y-IMsUY*C!G*KddDGrV+dt
y*UYoNoEy[whJpUhy]I#cSG;DURfVNy^zAzBk4V/IkRWEFC&n=n>oMoLP]zCHFcRkVcLcQk0n@KUJuzK
N9SCR!zDSDN>WvGzP%K3VVWAgmOjzEUsQqePzFG=TkY6TMoxzGQJM2GEL)AhW:rszHrMA8y)y;zIzJAv
JSEtY9XDHbznP]SzzozpzqzrzsztiOcFr9SgWmF(UlIokzkiVkzuJ%MZK>X;zvzwKmzUVpIfDDI5Qlzx
B/zySjs;zzz0z1q7UyG=W>OgUszSouovN*XID@EMAgzYz2G5K+I$QMKID=N6SeKYEwU>BqT@YPO.B8NI
ECM0S]J#E=VoMnWMRVVmWNHyRiWYCmP<P5F=D3CcD4S7P=quR5ZOU9E:NtS^K3HWA^Ogx#NPv>B/KPGm
L8V;z3SeB8z4gwQMaeG5KIBqERU>O#UYE9zBUxt:z5L4z6XiUsN6KYk(zSK+qVz7wwR&FkP!FOpUUXD^
z8z9Ffo)BjH^ORIIUBC-D/MBUrFqz%z&K#NJDjuDMFV/MDYbS%O2z(N<XKGhB5CmUseSw1gFCvqMz)z*
AgEMB/SjYWOPSkG,z+DPz,K+z-AiYgW$K:N[TLULGzO#FrV4EXT%G0K^S]ZFNIRfUyO(pDRmQIBdz<p>
o0D^XJKPNxxyRQU;VcP8M7OfS]NjC$SnDFXPYSMfE>L,L=D]P?z.D0QjJfrqIuOoVAE;BacpE(z=z>P6
o1rOYiS>F[z/TEXIA7Rmz:G=RSB3XMYgKDQcT0VUYoEPU8M$UyYPTIIjTRK]TCz;Nfc0O,z?z@Aiz[d2
A2J#M3S=QsTBRvN0X-XDBbD[XzAyE:O?Idb*b)b+b,b-NtS^b7b3b1b5bzb2F!KoMxF-UFNpI;U8A.YQ
M2U9ZEZOjDHjOAE)b6cAb^P=P<P5CmR5X?QqqvVVO<BYizMXHWw[D)WYHyRiVoMnM0ECS]WNVmpFePzF
C8E^FBZKLASHItW]jkOkTFjlC*t<WFVhY;ZCN*PxC/j:joZFjCT5JeDhynW)Y0HVOTGfKhFdDBWPn;Pw
Q5W<nEPTP@E&B4a%S(UzE8BnJQCfG<I-GNNPMHQgCyU+I@MJS*D*C7Sfa#N1IqD-A(ZfPaJ(MvB@DTQQ
SqU]OMEjPbQdJaOuE*NOUjN+BNG>J.X)T(VBX2U2MeI3Y-QTHVJRCnU8XQYTd2d1d3d4sSd5d6h0h1d8
M:KjUyOgUsT@YPG+N6SeB8XiQMYHKIG5K+I$D=BqEwRmeFR&AhXMO(G=W>QXYQaewuwvwwwxwyPWFkO.
W.WOKAH^JKP?z.X1XyX0k%FOP!xxxyx2ERBqD=FHXWYEXJD^OoVAE;RQU;VcP8M7OfS]NjC$SnDFXPOz
aQDTo?QQL4a1XSl3Z<FDo]o[a8aPaza^pkm[aRaSaTaUo^pAaqpja-BnPnI7DKN<G^D*C7Sfa#N1IqD-
AvzJzIE2VDy;R=FgPOu*OPHqp<O*FrhtW,W@W=A0OEJYP%Q)OGTLN[K:TJKLFcHeUoUpj<RyTVHst+Uq
DcPxC/EeA^QPGywUJFJbr#F<TjVjM*ToYNH8VnFAquD4P=P5PPI9OrS@LKQJQ=wStirqEDJwN*ZCj.Ox
EMW$K:N[TLAgYgpDB/zyGCKQH;GLjaZNQpFgu*OPHqp<O*FrhtFpZROKYsFsO#TJU/V1BZY/OGQ)P%JY
EwOgUsT@BqKIQMYHG5N6SeB8XiYPD=eJU>FOW6eceTeQKYeOePeNAhR&eFUywtSpQzL8z3I+PWFkT[Qi
ZGG.PHb0XQgggjwdOoQdP?NjXNYTL*P$chCpMXDeD^XJYESmOVF;I=LzKVC$cocgcnceSqd2c0ohNfS0
ByA(C7N<D*DKG^I7VyS*P@SfUzS(S/DTQQMHU+I@MJQgCyFWOcE8BnJQCfVGWIJPJ(MvPaZfW<Q5nEPT
S]M0P=b/WNVmECVoR5ZOU9NtS^K3HWb4orA6HlSLRGK$F=D3MUCmP5P<ogS7b:b;b.m/PxiCM7HyJ#TB
LfLcD0N.KxTMQ@T/RfF5E%KkN>UxWvcZN9GzTkU(Y@B;ACA>cobhBUbebjcYG=C9RSOes2EWM[Q?cULs
COO#TkFnETqudxdwp<G>jEjcUXBAVUW3EPt;hthsHqQXTjL!makxtbT/whoGoHZpB@J(ZjbBMpjYjZLy
D1K[F0HhHeW$K3P%A0OEJYQ)ZROKYsFsK:N[TLQBTJU/V1BZY/CKPQrMy)zJA8zHHmrqQHU>zIFcOfqw
K3P%A0VVgmWAOjzEQqGER&qwOfi^rsrrHDA8P5UkHhJnW$D1F0ZROKDfrtrug%g$g#g&rvcjFcDsgkRd
caIHJAJYNMD6YLqTGzK)Y>U]OMV2EjPbQdJaOuE*NOUjG>d)K*L*gpYTAUP&SnYjd6d5ZBNTU(q<qpd#
QcQTI3Y-UKEPL!chciXQXYYTFSW6cmcjckclcncocpcqcrcsctcucwcxcyczc0SqT(Pbd2U]OMV2G.Nn
a0PTP@S*VyI7DKN<G^D*C7SfUzS(S/DTQQMHQ4P1PnVWU+I@MJQgCyFWOcE8BnJQCfVGWIZ%Z&Z(Z)Z*
ToU;D[1B1CGD1DU#1EEyg$1Fj5A2FbM*QsG?E(T+H;SzIxTrUYVX1G1HN01I1JP)F<IdI[1KCpJFJ>S=
ZOjDP<P5CmR5O<VVBYPvE@QqQrePQ=MnS]ECM0P=quY<ccM7D!YQIWcZK3S^qvHlopqwCrSacYY6M2ZE
L*H*gpYTGTXQOVI=SmPHF;L;LzDsoxNfc0f@EKc;DXWWC6Kwgde<c/g3X,jKP.fGhGq0KxTMcZA0gmX>
DhDFXPXaynCdT0QcY0HVckSnU8ctDoymyocfSqk<XOmmOTGHQGJeC$cocnVccprOC3P;lCKqAzS&mRX<
VUY*RoW3fREPfKfQJVFyTxz-YdFjU%XoYoGSI5Q9hlYRU&F?ZMStY+bebhI<o1Q+KMUbgGfSfZfXv;fY
WBU5WMM0ECS]WNVmMnVoCmq[M:orA6H(GUQ)U7pED4CcHyJ#EdM7S^K3RCE=K$WYRiHlopFxXBD!WiMr
BlN2r3x4f!xt1X1l1k1hy>gqK&BeQ[JyxuKwgpgvQ9CgIcJcWOESXPRlU8TBJ1QsNrU,Y.1jQ/P6N(Rv
C$qIA-B3mLXISnFNPoXvVRLyZCSwP&JhGmcoVbFGDZS&T0cymKQ1W7C#C=YTL*H*MWAlBacnm71Z1a1b
YBY.xtJyQ[N2x4FPgv1iQ9C6KwgmxuIARNK&BeTBJ1QsNrJcU,WOESXPRlU8VkzuCgIYIcB0V=gqgpAU
O4YquCJ>Y;rOQId2V?FoEWV<FZEzQ3NUWBU5M:TpTYR#JxZGUeJKKASjCjwsL%N5zYWZHKM2GL1n1o1p
S8L/EKV:FkU:nSnTnUnVnWnXnYnZnanbncndnenfngnhninjnknlnmnnnonpnqnrnsntnunvnwnxnyAL
GfO@ELP(IU0T0SSBLbqW15161718191!1#14E.iykPkXkCkBT*PwZKKhFXGnT8YJEZtxULSVDUDjk9K-
Qdd+d-G.OMV2U]EjN+JaOuG>d)1%1&PbSqd2d1d3d4d5d6d7d8d9E*K*U2UKNnd*d,d/d.d:NOUjh0h1
X=Nji&T5VTS)Q.E+EYDqDiXNDNTXl8FuPMl,l.D7Qpj(j)j*j+ByCvDbbqj7KaDdT3CoG0T1m)UJEVL2
i^V=gqB0A<gkglgrghDsgdgpgmKwC6YBD5UkKDIcK&JycWgggjgvgngtgsgigxgugogfgegwYaA=I;F8
i%WNi@VmM0Y<KGAVS]M7CmMnVocci:RCMrECJ#Hyopomoooiojokolonb;b:b/b.P=ogoh0Gb6cBorA6
d-d;QdPbU2U]OMEjBNJaOud9d8E*h0d#NOUjG>SqMeYT1w1xd1d2d4d5d6d7d!d%d$d&d(d)d*d+d,d.
C0gIRUSjSzD5K(E(B/e(e)e*e+e-YBx4x5x6x7x8x9x!x#e9e!e#e$e%e&e,e.ezeoepemeg1(1+1)1*
By1.YpjAKRQOC7JPA(NjT5DnVTVag?qVw1C;juFaX=i&XNl6J$I7B@P-ZnMvJ(Zpa$TQTvZLBmK7NPUZ
DmYpjAjuZDE,T:Fam&m5I6SuK;K#yZu^bsD3V@MUj7bqgFS5GmY+YYbmKPE(P)F<EeR)CbJ;UhWmYbgb
L2EVT1m)G0UJbZm*bbV0W8KaDdgQgIgHm(bYQpDMj&bXEbzeZDE,L9MpIEVrYnbii=c4ray[EOYbbdgO
N6OgUsXi1/eOYHQMI$d[d]eWSeB8wyKIG5B/K+T@T[YPUyO.eYePPWEwBqU>FkeQeTeSeRQqKYQXW>S=
gdInIvS=Y-I%C9NTgkDsoxJ4u^OjgmV=gqgpC6inUXjEwXV]K+W^U]q0OVhGBAU4DBKlVUY*UKEPOMwY
nGdagCO[TQXTI=DGMkV]JXC.UTReEKGKu[O2VTY/bDQpgAJ^K8ijS8L/c+G<I-J$E&B@A(J+J;G.VRSp
eyYiPHB2CcV!ShW7zUC8T6S-V2S*YhI&U.y>XfR+EUTGY*UKEPV1sVYbE9YxnsGdV:I4S&CdT0LzbQTw
PaJPL-c8MvV/SzXTf6V2a=UMJJkgWIG<G2JwZlTTP-ZnTQCZfwU/V1YbJ4ZSC&V3KiweHTOPp>V@MHJf
e^YiPHTGYhW7V!B2EUVUI5zUFZKVcjT0CdS&AzLze/R+E$S-T6nsI&U.FBfXfAfBF5S*C!Y*RoEPW3fR
eugRLDA/CPgHgIgQY/UbJOgac&U%L/XoixOgJ!U8RlK6TBVMJ1e(x5FOibN2D5joM0ESWOMlTJx4YBBO
ylVcSnyVP&G?E(CXBaMWcprO1dz*0)c.c/c:c;c<L*yXyYQjU;NjT5VTl>l=MUB=XTTjTk1a1b1cC$co
rMA8y)PQzHzGrsrrA0rYy;zIzJN9K3OfqwrvrwrqrtruwwR&DWQJAhM2GEL)VVzEgmOjWAQqqvUsFkpS
D!CmVVPvO<BYi/QmePW*LTM2P5ZEWAWZE@Q=CxbMNhjDqvzEgm1VzFOjQqeRGupFM7qwcAb^cBb/b:b<
J.QdPbSqEjN+d-d,d+d:NOUjU2U]OMG.A(JaI;OuKmH[G4RRNpVRSpFBFbU&hkE*hKG>HTOShuK*WQFr
GTH*TIIjgpKxTMNff@c0YTL*1wTCTRZBcZSbF[oxLzL;g3jKKVz[rOj8rrrsA0rvqwgmJAorA6t9Hv1b
RBi0NjJfKZA(ZfnEQ5W<P@PTa0ZwZvZzZ1Z2Z3Z4Z5Z6Z7Z$Z!MvZmZnP-ZpnFB@J(k@k[Byq*JJkgl)
f>SxUuwXDGTrOxFdwYLAg0VKMkI9JfPw0PQsCMYFw?QFCZrTSvUirgY&J;R)CYZKB%rSw=
gDZCf?l1j:M]XTI=ITJhBvN=CcB3f(O]fyiujkOkTFC=K;DQStI6YYGmJFf[C4MkBuSvf<ZQXaM=
2CInIvU4jEDBM$NrDbXCCTJ0gJUXBAETJRKlYbPnVWMUjZusO#FnEZY/tm
g,CICFL;wdIMdV1Sy>C4O2G*I3JPZmZfXTMkJ;ZSPaR)COY7UszYRoVU
Z*l7Z)Z(Iyw^ioDTV/YbC.TQQ8p$K9pxo?o@S/od
Z.w>JfJ;UVE8Mkf:I9V/f(Oxf]Soa3Q5D-odw^JJ
alPHE$R+wdsyV:e/k&TGYhv[wVcSe;sKWDC&ZSCb
otJ4ZSC&p,oxN2BZhra1Ybn>n=cTFPsDAwKZa:p.
NRHVJkjwOTY0wMVHLyChq2Q9U4N*jljojkjsj4jxjz
XxBlDdG0T1gHN2RvKDQtA=QTO@TCWOMGPNUkcjGf
e-SaAcRrR(SITLD6YBU(IcC6VkK)Skc(xtY.D5Jy
pVUyYPT#ibFONIU5G=O(OgUswxzYinx5eFedpE
C#YY1mEDSti$C=K;boq&jtVRCXA-Mh0SR)UlKmSy
WqWvN>C2LFR92Qv<1UZBR-EHUUJoY<N9I(GzMnVo
mBmCQ.mFmHmImJJ4L#GDjSP:IBSgYlEYoxT:wh
2OCmR5PvO<VVM7i/BYD!P5E@TvgmQqQrQ=WZZEWA
F<wUVrP)EeToM*A^FAODQbGuGyPxQ=DcOEy)HFFEIE
Z2S(JfJJSvMkJ;FKoZUznEZzZvZ3Z4ZwZxZ0Z1W<P@
wcW9L;wVY&DtI=Sml7wdhAM,dNg.g/OJdVduHHUadi
2SI9ZSIXf%TQCZQFU/JfV2Y*J+MkVKfwrTrUrVFiXh
Q.E+D(FvS)EYDqIPWJP+T5FuS;l-l+mEmDmCmBmFmG
Q/RNJyxuK&C6CgJ%O%xwxt1jN2FPS2qsHFcQcRcScT
QPQJLKPxGywUwSJFEeDcC/S@Q=wTwRAhJbOfr#P=TE
q<hyEPJpRWMDDUP,M$C&UhV/CVQ#H@K)J!w4y^zBzA
C*E^n1n2FBn0U)WPD;0O0Pj?q/s=0Q0RItt<WF0S0T
IlW2KQbQOkbPSjXEQsWEJ9J[K7JzZNQ*wXuv0EL&B>
K%XdXcXbH?PVQacDcEC6CgEEEFGOT>OFcCJpMDJ6Si
OJg<ZfL;XTV;EKV]dHr?YFC4MkO[QhL/c+c,J@dVZh
QfCvBmXKFWCzZLwwL7C;Byq*XRXfQWr3tEJzEgC/U+
ftfvf$f(fyf0O]f^f;f3f*f,gBfsfuf!f#f=f/f+f6
h7bLbKbMD,OvT!bCMtKQI/IlW-MIHCZNA5W2BkUIOe
p*YeYhUcEEp)nsT%BzXHbyC;bwT^GwC:I&nvmvmwmx
I<YoRoVUEPY*UbW3fRfLfSfKfQfXfWfVfTfPgZgVfb
T6B2PHYiS-TwEUW7TGV!I&E$e?e@e/KVmLcjCdLzYh
URKzOVEKf@P.X,jLVIUNUGUbc;c<0(0)jKg3jMgEfG
TzJ0M$C&p,xsp/p-p.p:p;n=n>n@n[V3fWfVsEd5d6
H+mMKVNji&cjAzmKmLmPXNi?l6LNT0CdS&q*Q1X[YT
V@D3QgU+GNMHDbm;pwI@MJCyFWJwpzp0p1p2m<m=NP
XmGpXnPyE<TLSIAcXpCtG=N]E#NrNsISecdV0tHJS+
rEUkDfA=B0KDgqV=gkghDsglgrgsgtgggvgpA<Ngjo
CuiRyQZHs$uht7zbEsT,u=T#ykhRhSt4A:IckaA3NS
GOKGMjVXQaEFK%S0P&w7QsPVT>E=YjSnXMM*A]WGJ1
G1I4I8c/c:c&S&C!FZW7VbnZUNEUu?y]0;YiY*EPUX
omVmWNM0HyJ#EdM7S]ECE=Voi@MrF!s^RiHlopDXU=
A1q#CNkNFRIYklY&VUW3fRNSA3kaIcA:T#u=ykhRhS
FFOHM>FzBrDiXcCrMwLrh+BoIiC<DqD)D#TBmAmBmC
k!S$J?PwNFFwqTIHu+J-FnFULAUvUukUkEkLkNkCkX
scCbF5PHTGUKVHN*s!Pxk&C&SgFnS2jUsdseovouot
YfuHTDR/FyG!BAG#UXN)BmQfCvDYP5JwN*I-YhHTGP
Y5W$YVP*OGt+VCF#USK7SVC8LHP(K:N[TLEMYgh8R^
Y7UbN<EPP:jXD4JOs2E,P5VyS*GrV+CRP0M$OMU]FD
d7U]JaEjE*OuPbSqNOUjN+Qdh1h0X2d8d9G>U2UKM$
BEYDA2T+INQHHGH=F@R:STM$QsTZToI[P9QRz@B>Mm
ZdP-ZpnFZmZnMvZfPaA(a$J(B@ZkZjZlZoZhZqZrZe
aDaCaEaFaGaHaIaJaKaLaMaNaOaPaQaRaSaTaUaVaW
YtPKVYs2cZNTgxU9w4FYJWT;FCY&2hwMq@TkqTt;jF
e]akPJGjYyTqE$TwP:YiW7S-B2PHabacaiE]miajAz
ake]PJGjdoTqE$R+P:YiW7S-B2PHabadaiE]a[e=Az
Z+Z%Z:a+a7svZ-Z&Z)Z*Z,Z(Z;Z<Z/Z.a0P@S*avZ>
fRW3VURoEPY*KMUbI)jFRpfYfQfKfSfXgGfLfWsEd5
HXKUL+JTUWMdibn+n]kWJun*n,JWQhJcP!FkOgUscG
Z7Z6Z!Z$Z9Z#Z8P/ZhgCZ*TQxITwSoS*V/oUk3UZDK
j+RoosEPVUfLYxwnj,T%W3fRI5jFI)KMUbY*woQwRp
fESmPHW7B1e/g[T6EUYhVbObqVdstWE]IqS*S-YiFG
dClPK,uOw*U<lCnEKeIDBvtHV]k?f%0gkyVak=s[Do
Euv<1UO4V?WiQ^iah(VYEH2QF(F5J%YtKWEWNtRJC2
cbH*IjTISboxNfgpAUL*cZt9TMKxFYZBYT1wTCF[GK
Z<V/FDIyB4l7Vya1pxDTLDN<UhJpQay)UYoPw^WIm[
EiMdJWL(K@laloT;v=yOk-ySn]kWJTKUI.ElyLuqyN
b3BPHGhwVGs!FVQ8r2j4D#h-BwS*MNrxJgM.UlN*pY
z.YEXJOzJKH^KAWORQP?N8xxNjU;VcS]D@JfP8ERM?
boInUXC#K;StIvKlYbgbgJU4BAETZCVWQWt-jEDbY/
CKDTP!JqDblbKUiZJKH^OgFkI-V/Y>ZRPQV$L+JTUs
bnZQRnY+YDF2blGmK;StUKVcD^V2sUD3V@I9QeC!Jw
b#QeMkI9TQUiSvVKXTJfCZQFrTf2f&w>f:I=L;f%J+
j3Q9HTD#DztEY;M$QIIwOTHVFZU4N*h-seovQnDRDM
d6U]M$O#UKOMGzTzU4J0FnFrEjU2PbUjNOJahkhsp<
sCOMB3M$O#UKU]GzTzJ0UhP0T<NTY>ULRfDUP,JpRW
eAOgUsUyBqO.XiQhT@FkN6KYQMKIG5I$YHgwK+B/L8
RCS]WMCmECMnVoVmM0Y=UUN>C2MLR5ZONtS^F!MrHy
AlMWVcP&Sn1cwjOnC#TkhtE(GmA-bmYYITJhMUI)jF
b&OeCkbNbMO1PdKkC2NQL&CYHCMIA5ZNT!bJbIbQbC
A$UvR<iiH5ARIJOAcCJ!N%TnKHK%JpMDP,DUKkJKXc
d%U]QdOMEjJaOuPbE*h0d#G>N+BNd8d9NOUjd)hkd2
UqPOAvO6Upj<RyTVFgu*sQp=p<OGN[TLK:W,W@OPHq
d!JaOuU]QdEjE*h0PbNOUjG>N+BNd8d9d)hkd2d#OM
foYhVGhwjFEPRofpI)CfKlYbG6M.PHSmMTTGG4nsC:
n.ibQ!V7Lin-y=EkK)C6CgXcH@cWU(KkUWMdL+KU2k
ZiZqZgB@nFA(J(P-ZpMvZnJPk@L-L4V/a-R)DGKZQN
ZqZkZmnFJPV/L4L-R)B@DGV1JfQNa-kgTQYFMkC4By
b8o0P?RQH^z.KAD^XJS]ECVoK?UeJKOzFcOoMfZFM!
mwUcYeEEYhI&C:p*mvT1EOJJMvp)C/C;T^XHU.U?GP
BOU,U:L/RlU8Q9XPESN2Y.TBJcIXXMJ1WOQiVkIrKi
aNOZ0cUZDKIgTEW6TKUgatT$O#H^JTn$S*V/CyTpHX
p=NPR?WKV2SVqYRfYbM$EXCmJfYXWBMiUhJ4DUUSGz
L]YhWKCfVGQ4FWKlMHE8VWsVQ7VyN<OPp>U+V@K#Yb
PXYDLFWqN>IRL,B.WvTZYPYStLV&FxA:AeGJIKXcRQ
Q(R6QbE8VoXPPuTfA?NbjoSIHgJiC=NXWYD)M/W$ZF
Q+VdI;RZKmM=W!k5VeFTe.Q*sUYhVGCfS=N,KyNKF5
ZgB@JPV/L-QQL4QNDGV1RXCbJJk3UTSzG<UZpxDTFD
h(LFWvWiO;N>GzK)H@XdB9cVcUP,NJW$U2I[ToEeUy
r%M$J0O#V1IXJ+LeY-IwU4FnOMU]t7I%J;W&Fkf%Jf
d(U/BZTJV2OMFsO#HfM$FnMkRoY*CZKZD7BoFeNgA+
ZeJPJ;JJk3G<S(XTMkTQUIUhkgV/FDaKCyNPUZKiWI
3VMfE>L,S6SiG%CjK&XdH@XcL[K7U[IocDF8KDX-RH
3Wc)XjU%SsW(PoGsH[G4TyOYXNX6TlVOSpURMmB>Xo
3XSkKBJZM#npEKCntCzUCZP.XUK)NMXjJ6KySgJ4Q[
3YYDT-S@NBKzX,P.UKTGMVICY$PVM$FrhtSnP&XGXY
3dMqF;HPAoNGMsRgG4H!IzHkI?LIBtY&kUA#c/X&AD
3eD5F7Y)xtNqB8V(SRVlEKSkVkC6cWU(IcB0JyRNYB
3fKBD7A;F]HMCZSkXjTyI[ToFEC=NXfwB*JYK)GzM!
3gMcF#YVUSPpB,M>FFD#G8CFFzP+SDO:IkIhMbEMW$
3hTGPHYiW7S*B2T6EUTwS&IqE$R+V!V:F5CbYhI&U.
3icjT0TGPHYTS&CdFHDfKVAzF2c0VUY*YiW7e<oxNf
3jW$AvPOUqO6HsOGK:FsYsOKZRW,W@OPHqJYP%McUt
3kWpVpA!2dO/NuDpR902D<PZNwQAHBO0RtJnEoX%At
3lNJKka1MFV/JqI9R)QVFpq<SxGNFkOgUsQqRHW.IO
3mJfI9QeTQUiYhKBMkXTw>SxXhJ+V2RoQ4rgYFJPJJ
3nnEQ5PTW<S(J;JJJfP@E&B4a%ZvZzZxZwa0Z)Z4Z2
3oSqPbMeT(d20bJ.HVQTI3hud4sSd3VBd#d$h0d1E*
3pE$R+L?dMdfvCnLvBF;vDg)vEp)DGG#V!B2J4S-R)
3qC6DURNMDCgY=KUVDJpIYcIK%P(FYcCJ,cDj]VkC&
3rG*O2EJSpKyP.jKjLTvdDKdPqdxY*UKEPVUOVX,IM
3shyJ0M$TzC&otFPJyq<J!H@n=p.p,xsP:SjD[fVOM
3tU.jFEPhwI)VGCvDYV<G4M.sUQ+RTWDUVJJr-PxI&
3uKGP&f@i%MjI,c0NfO,U]M$KQKrT$WMESJKSnL*Y<
3vc&UYS&I4G1Y-sUY*EPUKCIQcIMnpk1T/cSJpDUUN
3wKBQeTQUiYhV2RoMkVKI9JfXTJ;JJrVCZKZOrM!G.
y#VoVmMnCmR5S]M0WNECHyq[M7RfI(N>C2ccY<i:K$
e&F8KDgqRMS%VkC6IcB0V=A<DsYYL[YgKwUkYBP,K&
F8x9KDgqRMCXE@S;TOK7U[IoSQPYBRJNM*Q3G%VHYg
y:GeFdU)TpP9KOTNTTQRAyCLA#M3XjXmGpN]SIAcRc
o!VOAkBdSaSHB*SV2NYWSkAcBkM!C9K)KhJJO7FrU/
y/P5YYE@VMt<SsTuQ=PvCmO8ZLI*WPY7FAA^PxC/WF
y-J3MEJ4M$U]Q9S2NTQ!Jyq<CVWSiKH@U(OjgmKwFP
3BKBC=F<FENXI[ToQbJJh@XjH#R6LPOEV?ZFFAD7EF
xPM2NUTYU5WBZOO.zYOmQZK#VcQ3wRCzDiZEYPFOP5
0=LSH<XdR7RJV9EFQaK%HxSiZPH]WqMLKEIRTSNwRh
k/TtZDYbUhlRa3c3gbgFY/WmpBEOj.YpEVIXIDJ+J;
0>T#O(UyYPu=ykinnzFBNIkbEFG=SjB/G5K+CSW3ib
BbNzX%EoR=JnQaT>OFVDO5N.BoD0H?HfM3RzX-XDTB
MXZEU7WBW?AEb6QKcAM2UyYPT/I!OprOT.VVQqqvpF
HUL%LxEzBQX0RHB0IcVlAerEK1HOPFh&LrH4BVDgNm
hWQgG.axIJhUhVTySpMhhXhIhGOVjLhJg3jHG1hZhL
ELGfO@P(KiDj16SBHyqWB$IUZK0T1#1!iy18xdGVPw
FLScL,Q!CQBYCmIgQhA^PXTBizpSO<QqHlGxN(VVeP
fXVUY*RoW3fRv;fQfKfZI5YiEPUKYoTJfSfLKMUbgG
r6B]XAIpQ;D.NVNWk0P]LGy)IAJ:zuC6CgRNXsh0ot
1YYBxtB0YaIcFPJygggjA=UkV=gqIuK&Q91igpKwI;
HzWYD)LhVoScNBS>TIorA6F@HvSWSLV&XVS,RJR9Wi
b?Q*Q=L0E@VVHlizPvQJu*FgP5O8SLINEfjDi/BYL)
16GfO@P(KiDj18FXGnSBELK-w>151!1#xdGVPwIUE.
y.U%XjY0ozBiJkU&Y*SjB<qUD[FePbTFChSsk^SzG3
yfJ0M$TzMUyrU4jECTIwp,p.n=h2z[XCDbC&k&j5hy
ozCPU%tpQcL!I%I3HVOTXoXjBiJkuCY-M#V]O-QTFH
o9U8XMRlckMYIFY0HVqXVSIuY)FBXjFbVXU^ImD5YB
yWRnXMD^VcShDRB/VSclS0M*XjY0VBXQL*C3OTW6rO
b60LX?cAZES6k5M2MXZOU5R5CmS]M0WYE)0KQKcB0d
pMU>GxAMOgD=FkQhS@pFT[BqT$UsYPQMKIYHEwpSFa
d#QdU]EjOMJaOuh1NOUjPbE*N+d+Nnd-d,SqU2UKTz
0oY/V1U/BZH[UbRoCZKZK9tjYoJOd&d(fwTJFeD7Or
10gtDsVRW1MeB0A0Ym1zgnXIYYA]gkA<BRF8RuI;Km
o4B.H@XdS6t%EWX-ONHoD@1/RWU(M0R9LFeP2xK&Y<
gwzSOgK+UyCSo(L8BqQhO.N6XiUsQirOotS2P6Ng1u
b2NtO?bzb,b+AQUm0EURFbb-RJU;J)M)2Zz^Wi2QA6
yEJ=CbP0TjUKjYVREPjFUXVHT<P:JOY/OMGrBAEeW>
y1YhM.I#YxRoPHSmMTVbEFRWG2V:G4YiW7QwQxfpjF`.split('\n');
THEMES_ARR.splice(11, 0, MIXED_TOKENS);
THEMES_ARR.push(MIXED_TOKENS);
const decodeTheme = (s) => s.match(/../g).map((t) => WORDS[B85.indexOf(t[0]) * 85 + B85.indexOf(t[1])]).join(' ');
export { THEMES_ARR, MIXED_TOKENS, decodeTheme };
