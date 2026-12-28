/* Plan de route: training programs and exercise illustrations (img/, credits in CREDITS.md). */
(function(){
const E=(key,name,sets,lo,hi,muscles,opts={})=>({key,name,sets,lo,hi,muscles,rest:opts.rest||(lo<=8?'2–3 min':'60–90 s'),kind:opts.kind||'weight',note:opts.note||''});
const PROGRAMS=[
 {key:'push',name:'Push',sub:'Chest, shoulders, triceps',color:'#E07A5F',ex:[
   E('bench','Barbell bench press',4,6,8,'Chest, shoulders, triceps',{note:'The key lift: track the weight.'}),
   E('incline_db','Incline dumbbell press',3,8,10,'Upper chest, shoulders'),
   E('shoulder_press','Seated dumbbell shoulder press',3,8,10,'Shoulders, triceps'),
   E('lateral_raise','Lateral raise',3,12,15,'Side delts',{rest:'60 s'}),
   E('dips','Dips',3,8,12,'Chest, triceps',{kind:'bodyweight',note:'Add weight once you pass 12 reps.'}),
   E('triceps_pushdown','Triceps pushdown',3,10,12,'Triceps')]},
 {key:'pull',name:'Pull',sub:'Back, biceps, abs',color:'#5B8DEF',ex:[
   E('pullup','Pull-ups',4,6,10,'Back, biceps',{kind:'bodyweight',note:'Aim for one more rep each session.'}),
   E('barbell_row','Barbell row',3,8,10,'Back, biceps'),
   E('close_pulldown','Close-grip lat pulldown',3,10,12,'Back, biceps'),
   E('db_row','One-arm dumbbell row',3,10,10,'Back (per arm)'),
   E('face_pull','Face pull',3,12,15,'Rear delts, posture',{rest:'60 s'}),
   E('curl_db','Dumbbell curl',3,10,12,'Biceps',{rest:'60 s'}),
   E('hammer_curl','Hammer curl',2,10,12,'Biceps, forearms',{rest:'60 s'}),
   E('hanging_leg_raise','Hanging leg raise',3,10,15,'Abs',{kind:'bodyweight',rest:'60 s'}),
   E('cable_crunch','Cable crunch',3,12,15,'Abs',{rest:'60 s'})]},
 {key:'legs',name:'Legs',sub:'Quads, glutes, calves',color:'#4CAF7A',ex:[
   E('squat','Barbell squat',4,6,8,'Quads, glutes'),
   E('rdl','Romanian deadlift',3,8,10,'Hamstrings, glutes, lower back'),
   E('leg_press','Leg press',3,10,12,'Quads, glutes'),
   E('walking_lunge','Dumbbell walking lunge',3,10,10,'Quads, glutes (per leg)'),
   E('leg_curl','Seated leg curl',3,12,12,'Hamstrings',{rest:'60 s'}),
   E('calf_raise','Standing calf raise',3,15,15,'Calves',{rest:'60 s'}),
   E('plank','Plank',3,45,45,'Abs, core',{kind:'time',rest:'60 s'})]},
 {key:'cardio',name:'Cardio',sub:'Treadmill, bike, rower',color:'#F2B33D',ex:[]}
];
const CARDIO_TYPES=[
 {key:'endurance',name:'Endurance',hint:'30–40 min at 9–10 km/h, you can still talk'},
 {key:'fractionne',name:'Intervals',hint:'5 min warm-up, 8 × (1 min at 13 km/h + 1 min at 7 km/h), 4 min cool-down'},
 {key:'doux',name:'Easy',hint:'20–30 min bike, rower or incline walk'}];


// two frames, start and end of the movement; CSS swaps them
const BASE=window.PDR_IMG||(k=>'img/'+k+'.webp');
const draw=k=>'<img src="'+BASE(k+'-1')+'" alt="" loading="lazy">'+(k==='plank'?'':'<img src="'+BASE(k+'-2')+'" alt="" loading="lazy">');
const pic=k=>'<img src="'+BASE(/-\d$/.test(k)?k:k+'-1')+'" alt="">'+(/-\d$/.test(k)?'':'<img src="'+BASE(k+'-2')+'" alt="">');
window.PDR_SPORT={PROGRAMS,CARDIO_TYPES,draw,pic};
})();
