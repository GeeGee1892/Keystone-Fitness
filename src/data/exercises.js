// Exercise database - IDs must match workoutTemplates.js exactly
// Images mapped to training-fit-library folder structure

export const exerciseDB = {
  // ============ PUSH DAY EXERCISES ============
  chest_press_incline: {
    name: 'Incline Dumbbell Press',
    category: 'Chest',
    muscles: 'Upper chest, front delts',
    cues: ['Set bench to 30° incline', 'Control the negative', 'Full stretch at bottom', 'Press to full lockout'],
    media: require('../../training-fit-library/chest/incline-dumbbell-press.png')
  },
  chest_press_flat_bb: {
    name: 'Flat Bench Press',
    category: 'Chest',
    muscles: 'Mid chest, triceps',
    cues: ['Maintain slight arch', 'Touch mid-chest', 'Drive through floor', 'Explosive concentric'],
    media: require('../../training-fit-library/chest/chest-press.png')
  },
  shoulder_press_db: {
    name: 'Seated Dumbbell Press',
    category: 'Shoulders',
    muscles: 'Front & side delts, triceps',
    cues: ['Maintain neutral spine', 'Full lockout overhead', 'Elbows under hands', 'Core tight'],
    media: require('../../training-fit-library/shoulders/dumbbell-shoulder-press.png')
  },
  chest_fly_cable: {
    name: 'Cable Fly',
    category: 'Chest',
    muscles: 'Chest',
    cues: ['Slight elbow bend throughout', 'Squeeze at center', 'Feel chest stretch', 'Slow eccentric'],
    media: require('../../training-fit-library/chest/cable-chest-fly.png')
  },
  lateral_raise_db: {
    name: 'Lateral Raise',
    category: 'Shoulders',
    muscles: 'Side delts',
    cues: ['Lead with elbows', 'No swinging', 'Stop at shoulder height', 'Slight forward lean'],
    media: require('../../training-fit-library/shoulders/lateral-raise.png')
  },
  tricep_pushdown_rope: {
    name: 'Rope Pushdown',
    category: 'Triceps',
    muscles: 'Triceps',
    cues: ['Elbows pinned to sides', 'Spread rope at bottom', 'Full extension', 'Squeeze contraction'],
    media: require('../../training-fit-library/triceps/cable-tricep-pushdowns.png')
  },
  tricep_overhead_cable: {
    name: 'Overhead Cable Extension',
    category: 'Triceps',
    muscles: 'Triceps (long head)',
    cues: ['Face away from cable', 'Elbows by ears', 'Extend fully', 'Feel the stretch'],
    media: require('../../training-fit-library/triceps/overhead-tricep-extension.png')
  },
  cable_crunch: {
    name: 'Cable Crunch',
    category: 'Abs',
    muscles: 'Abs',
    cues: ['Kneel facing cable', 'Crunch down', 'Round spine', 'Squeeze abs'],
    media: require('../../training-fit-library/abs/cable-crunch.png')
  },

  // ============ PULL DAY EXERCISES ============
  pullup: {
    name: 'Pull-up',
    category: 'Back',
    muscles: 'Lats, biceps',
    cues: ['Full dead hang at bottom', 'Pull elbows to hips', 'Chin over bar', 'Control descent'],
    media: require('../../training-fit-library/back/assisted-pull-ups.png')
  },
  row_chest_supported: {
    name: 'Chest-Supported Row',
    category: 'Back',
    muscles: 'Upper back, lats',
    cues: ['Chest on incline bench', 'Pull elbows back', 'Squeeze at top', 'Full stretch'],
    media: require('../../training-fit-library/back/incline-dumbell-row.png')
  },
  row_cable_1arm: {
    name: '1-Arm Cable Row',
    category: 'Back',
    muscles: 'Lats, mid back',
    cues: ['Stand or kneel', 'Pull to hip', 'Rotate slightly', 'Squeeze lat'],
    media: require('../../training-fit-library/back/cable-row.png')
  },
  rear_delt_fly_cable: {
    name: 'Rear Delt Cable Fly',
    category: 'Shoulders',
    muscles: 'Rear delts',
    cues: ['Cables at head height', 'Pull wide', 'Squeeze shoulder blades', 'Control return'],
    media: require('../../training-fit-library/shoulders/reverse-flys.png')
  },
  face_pull: {
    name: 'Face Pull',
    category: 'Shoulders',
    muscles: 'Rear delts, rotator cuff',
    cues: ['Rope at face height', 'Pull to ears', 'External rotate at end', 'Squeeze rear delts'],
    media: require('../../training-fit-library/shoulders/resistance-band-row.png')
  },
  curl_incline: {
    name: 'Incline Dumbbell Curl',
    category: 'Biceps',
    muscles: 'Biceps (long head)',
    cues: ['Set bench to 45°', 'Arms hang straight', 'Full stretch at bottom', 'Curl to shoulder'],
    media: require('../../training-fit-library/biceps/incline-dumbbell-biceps-curls.png')
  },
  curl_hammer: {
    name: 'Hammer Curl',
    category: 'Biceps',
    muscles: 'Biceps, brachialis, forearms',
    cues: ['Neutral grip', 'Elbows at sides', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/biceps/hammer-curls.png')
  },
  curl_reverse: {
    name: 'Reverse Curl',
    category: 'Biceps',
    muscles: 'Forearms, brachialis',
    cues: ['Overhand grip', 'Elbows stationary', 'Squeeze forearms', 'Control descent'],
    media: require('../../training-fit-library/biceps/barbell-curls.png')
  },
  wrist_curl: {
    name: 'Wrist Curl',
    category: 'Biceps',
    muscles: 'Forearm flexors',
    cues: ['Forearms on bench', 'Wrists hang over edge', 'Curl weight up', 'Full ROM'],
    media: require('../../training-fit-library/biceps/barbell-curls.png')
  },

  // ============ LEG DAY EXERCISES ============
  squat_hack: {
    name: 'Hack Squat',
    category: 'Legs',
    muscles: 'Quads, glutes',
    cues: ['Back flat on pad', 'Feet shoulder width', 'Full depth', 'Drive through heels'],
    media: require('../../training-fit-library/legs/hack-squat.png')
  },
  rdl: {
    name: 'Romanian Deadlift',
    category: 'Legs',
    muscles: 'Hamstrings, glutes, lower back',
    cues: ['Slight knee bend', 'Hinge at hips', 'Feel hamstring stretch', 'Squeeze glutes at top'],
    media: require('../../training-fit-library/back/dumbbell-romanian-deadlift.png')
  },
  leg_extension: {
    name: 'Leg Extension',
    category: 'Legs',
    muscles: 'Quads',
    cues: ['Adjust pad to ankles', 'Full extension', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/legs/leg-extensions.png')
  },
  leg_curl_seated: {
    name: 'Seated Leg Curl',
    category: 'Legs',
    muscles: 'Hamstrings',
    cues: ['Pad above heels', 'Curl down', 'Squeeze at bottom', 'Control return'],
    media: require('../../training-fit-library/legs/lying-leg-curl.png')
  },
  bulgarian_split_squat: {
    name: 'Bulgarian Split Squat',
    category: 'Legs',
    muscles: 'Quads, glutes',
    cues: ['Rear foot on bench', 'Lower until thigh parallel', 'Drive through front heel', 'Keep torso upright'],
    media: require('../../training-fit-library/legs/dumbbell-lunges.png')
  },
  calf_raise_standing: {
    name: 'Standing Calf Raise',
    category: 'Legs',
    muscles: 'Gastrocnemius',
    cues: ['Full stretch at bottom', 'Rise onto toes', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/legs/barbell-squats.png')
  },
  calf_raise_seated: {
    name: 'Seated Calf Raise',
    category: 'Legs',
    muscles: 'Soleus',
    cues: ['Pad on knees', 'Full stretch at bottom', 'Rise onto toes', 'Hold at top'],
    media: require('../../training-fit-library/legs/barbell-squats.png')
  },

  // ============ CARDIO ============
  cardio_treadmill_walk: {
    name: 'Incline Treadmill Walk',
    category: 'Cardio',
    muscles: 'Full body, cardiovascular',
    cues: ['15% incline', '3.5-4 kph', 'Arms swing naturally', 'Maintain posture'],
    media: null
  },

  // ============ ADDITIONAL EXERCISES FOR CUSTOM WORKOUTS ============
  
  // CHEST
  chest_press_flat_db: {
    name: 'Flat Dumbbell Press',
    category: 'Chest',
    muscles: 'Mid chest, triceps',
    cues: ['Full range of motion', 'Squeeze at top', 'Palms forward', 'Control descent'],
    media: require('../../training-fit-library/chest/dumbbell-bench-press.png')
  },
  chest_press_incline_bb: {
    name: 'Incline Barbell Press',
    category: 'Chest',
    muscles: 'Upper chest, front delts',
    cues: ['Set bench to 30° incline', 'Bar to upper chest', 'Drive through feet', 'Full lockout'],
    media: require('../../training-fit-library/chest/incline-barbell-press.png')
  },
  chest_press_decline_bb: {
    name: 'Decline Bench Press',
    category: 'Chest',
    muscles: 'Lower chest, triceps',
    cues: ['Set bench to 15-30° decline', 'Bar to lower chest', 'Keep elbows tucked', 'Full lockout'],
    media: require('../../training-fit-library/chest/decline-bench-press.png')
  },
  chest_press_decline_db: {
    name: 'Decline Dumbbell Press',
    category: 'Chest',
    muscles: 'Lower chest, triceps',
    cues: ['Set bench to 15-30° decline', 'Full stretch at bottom', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/chest/decline-dumbbell-bench-press.png')
  },
  chest_press_machine: {
    name: 'Machine Chest Press',
    category: 'Chest',
    muscles: 'Chest, triceps',
    cues: ['Adjust seat height', 'Full extension', 'Shoulders back', 'Controlled tempo'],
    media: require('../../training-fit-library/chest/incline-chest-press.png')
  },
  chest_fly_incline_cable: {
    name: 'Incline Cable Fly',
    category: 'Chest',
    muscles: 'Upper chest',
    cues: ['Set cables low', 'Bring hands up and together', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/chest/incline-cable-fly.png')
  },
  chest_fly_incline_db: {
    name: 'Incline Dumbbell Fly',
    category: 'Chest',
    muscles: 'Upper chest',
    cues: ['Set bench to 30°', 'Slight elbow bend', 'Feel the stretch', 'Squeeze at top'],
    media: require('../../training-fit-library/chest/incline-dumbbell-fly.png')
  },
  chest_fly_machine: {
    name: 'Pec Deck',
    category: 'Chest',
    muscles: 'Chest',
    cues: ['Elbows at 90°', 'Squeeze hard at contraction', 'Pause for 1 second', 'Full stretch'],
    media: require('../../training-fit-library/chest/flys.png')
  },
  chest_dip: {
    name: 'Chest Dip',
    category: 'Chest',
    muscles: 'Lower chest, triceps',
    cues: ['Lean forward 20-30°', 'Deep stretch', 'Full lockout', 'Elbows flared slightly'],
    media: require('../../training-fit-library/chest/dips.png')
  },
  chest_close_grip_bench: {
    name: 'Close Grip Bench Press',
    category: 'Chest',
    muscles: 'Inner chest, triceps',
    cues: ['Hands shoulder-width apart', 'Elbows close to body', 'Touch lower chest', 'Full lockout'],
    media: require('../../training-fit-library/chest/close-grip-bench-press.png')
  },

  // BACK
  lat_pulldown: {
    name: 'Lat Pulldown',
    category: 'Back',
    muscles: 'Lats, biceps',
    cues: ['Lean back slightly', 'Pull to upper chest', 'Squeeze lats', 'Control return'],
    media: require('../../training-fit-library/back/cable-lat-pulldown.png')
  },
  lat_pulldown_close: {
    name: 'Close Grip Lat Pulldown',
    category: 'Back',
    muscles: 'Lats, biceps',
    cues: ['Use V-bar or close grip', 'Pull to chest', 'Squeeze at bottom', 'Full stretch at top'],
    media: require('../../training-fit-library/back/cable-lat-pulldown-close-grip.png')
  },
  row_barbell: {
    name: 'Barbell Row',
    category: 'Back',
    muscles: 'Upper back, lats, biceps',
    cues: ['Hinge at hips', 'Pull to lower chest', 'Squeeze shoulder blades', 'Control descent'],
    media: require('../../training-fit-library/back/barbell-row.png')
  },
  row_cable_seated: {
    name: 'Seated Cable Row',
    category: 'Back',
    muscles: 'Mid back, lats, biceps',
    cues: ['Sit tall', 'Pull to navel', 'Squeeze shoulder blades', 'Control return'],
    media: require('../../training-fit-library/back/cable-row.png')
  },
  pullup_assisted: {
    name: 'Assisted Pull-up',
    category: 'Back',
    muscles: 'Lats, biceps',
    cues: ['Use band or machine', 'Full ROM', 'Pull elbows down', 'Control the negative'],
    media: require('../../training-fit-library/back/assisted-pull-ups.png')
  },
  pullup_hammer: {
    name: 'Hammer Grip Pull-up',
    category: 'Back',
    muscles: 'Lats, biceps, brachialis',
    cues: ['Neutral grip', 'Pull elbows to sides', 'Chin over bar', 'Full stretch at bottom'],
    media: require('../../training-fit-library/back/hammer-grip-pull-ups.png')
  },
  deadlift: {
    name: 'Deadlift',
    category: 'Back',
    muscles: 'Lower back, glutes, hamstrings',
    cues: ['Bar over mid-foot', 'Chest up', 'Drive through heels', 'Lockout with hips'],
    media: require('../../training-fit-library/back/deadlift.png')
  },
  back_extension: {
    name: 'Back Extension',
    category: 'Back',
    muscles: 'Lower back, glutes',
    cues: ['Pad at hip crease', 'Lower controlled', 'Squeeze glutes at top', 'Don\'t hyperextend'],
    media: require('../../training-fit-library/back/back-extension.png')
  },

  // SHOULDERS
  shoulder_press_arnold: {
    name: 'Arnold Press',
    category: 'Shoulders',
    muscles: 'All deltoid heads',
    cues: ['Start palms facing you', 'Rotate as you press', 'Full lockout', 'Reverse on way down'],
    media: require('../../training-fit-library/shoulders/arnold-press.png')
  },
  shoulder_press_machine: {
    name: 'Machine Shoulder Press',
    category: 'Shoulders',
    muscles: 'Shoulders, triceps',
    cues: ['Adjust seat height', 'Press overhead', 'Full lockout', 'Control descent'],
    media: require('../../training-fit-library/shoulders/dumbbell-shoulder-press.png')
  },
  front_raise: {
    name: 'Front Raise',
    category: 'Shoulders',
    muscles: 'Front delts',
    cues: ['Arms straight or slight bend', 'Raise to eye level', 'Control descent', 'No swinging'],
    media: require('../../training-fit-library/shoulders/front-raise.png')
  },
  upright_row: {
    name: 'Upright Row',
    category: 'Shoulders',
    muscles: 'Side delts, traps',
    cues: ['Wide grip reduces impingement', 'Lead with elbows', 'Pull to chest level', 'Control descent'],
    media: require('../../training-fit-library/shoulders/dumbbell-upright-row.png')
  },
  reverse_fly_machine: {
    name: 'Reverse Pec Deck',
    category: 'Shoulders',
    muscles: 'Rear delts',
    cues: ['Chest against pad', 'Arms straight', 'Squeeze at back', 'Control return'],
    media: require('../../training-fit-library/shoulders/reverse-butterfly.png')
  },

  // LEGS
  squat_barbell: {
    name: 'Barbell Squat',
    category: 'Legs',
    muscles: 'Quads, glutes, hamstrings',
    cues: ['Bar on upper traps', 'Chest up', 'Break at hips and knees', 'Drive through heels'],
    media: require('../../training-fit-library/legs/barbell-squats.png')
  },
  squat_front: {
    name: 'Front Squat',
    category: 'Legs',
    muscles: 'Quads, core',
    cues: ['Bar on front delts', 'Elbows high', 'Stay upright', 'Full depth'],
    media: require('../../training-fit-library/legs/front-squats.png')
  },
  squat_goblet: {
    name: 'Goblet Squat',
    category: 'Legs',
    muscles: 'Quads, glutes',
    cues: ['Hold DB at chest', 'Elbows inside knees', 'Full depth', 'Drive through heels'],
    media: require('../../training-fit-library/legs/dumbbell-squats.png')
  },
  leg_press: {
    name: 'Leg Press',
    category: 'Legs',
    muscles: 'Quads, glutes',
    cues: ['Feet shoulder width', 'Lower until 90°', 'Don\'t lock out', 'Control descent'],
    media: require('../../training-fit-library/legs/seated-leg-press.png')
  },
  leg_curl_lying: {
    name: 'Lying Leg Curl',
    category: 'Legs',
    muscles: 'Hamstrings',
    cues: ['Hips flat on pad', 'Curl to glutes', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/legs/lying-leg-curl.png')
  },
  lunge_db: {
    name: 'Dumbbell Lunge',
    category: 'Legs',
    muscles: 'Quads, glutes',
    cues: ['DBs at sides', 'Long stride', 'Back knee to floor', 'Drive through front heel'],
    media: require('../../training-fit-library/legs/dumbbell-lunges.png')
  },
  lunge_walking: {
    name: 'Walking Lunge',
    category: 'Legs',
    muscles: 'Quads, glutes',
    cues: ['Long stride forward', 'Back knee to floor', 'Step through', 'Keep torso upright'],
    media: require('../../training-fit-library/legs/lunges.png')
  },
  hip_thrust: {
    name: 'Hip Thrust',
    category: 'Legs',
    muscles: 'Glutes, hamstrings',
    cues: ['Upper back on bench', 'Bar on hips', 'Drive through heels', 'Squeeze glutes at top'],
    media: require('../../training-fit-library/legs/barbell-squats.png')
  },
  sumo_deadlift: {
    name: 'Sumo Deadlift',
    category: 'Legs',
    muscles: 'Quads, glutes, adductors',
    cues: ['Wide stance', 'Toes out', 'Chest up', 'Drive through heels'],
    media: require('../../training-fit-library/legs/sumo-deadlift.png')
  },
  step_up: {
    name: 'Step Up',
    category: 'Legs',
    muscles: 'Quads, glutes',
    cues: ['Foot flat on box', 'Drive through heel', 'Full hip extension', 'Control descent'],
    media: require('../../training-fit-library/legs/step-ups.png')
  },

  // BICEPS
  curl_barbell: {
    name: 'Barbell Curl',
    category: 'Biceps',
    muscles: 'Biceps',
    cues: ['Elbows at sides', 'Full ROM', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/biceps/barbell-curls.png')
  },
  curl_dumbbell: {
    name: 'Dumbbell Curl',
    category: 'Biceps',
    muscles: 'Biceps',
    cues: ['Alternate or together', 'Supinate at top', 'Squeeze bicep', 'Control descent'],
    media: require('../../training-fit-library/biceps/biceps-curls.png')
  },
  curl_cable: {
    name: 'Cable Curl',
    category: 'Biceps',
    muscles: 'Biceps',
    cues: ['Constant tension', 'Elbows stationary', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/biceps/cable-curls.png')
  },
  curl_preacher: {
    name: 'Preacher Curl',
    category: 'Biceps',
    muscles: 'Biceps (short head)',
    cues: ['Armpit at top of pad', 'Full stretch at bottom', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/biceps/preacher-curls.png')
  },
  curl_concentration: {
    name: 'Concentration Curl',
    category: 'Biceps',
    muscles: 'Biceps (peak)',
    cues: ['Elbow against inner thigh', 'Isolate the bicep', 'Squeeze hard at top', 'Control descent'],
    media: require('../../training-fit-library/biceps/concentration-curls.png')
  },

  // TRICEPS
  tricep_pushdown_bar: {
    name: 'Bar Pushdown',
    category: 'Triceps',
    muscles: 'Triceps',
    cues: ['Elbows stationary', 'Full lockout', 'Squeeze triceps', 'Controlled negative'],
    media: require('../../training-fit-library/triceps/cable-tricep-pushdowns.png')
  },
  tricep_overhead_db: {
    name: 'Dumbbell Overhead Extension',
    category: 'Triceps',
    muscles: 'Triceps (long head)',
    cues: ['Hold DB overhead', 'Lower behind head', 'Elbows stationary', 'Full extension'],
    media: require('../../training-fit-library/triceps/dumbbell-seated-overhead-tricep-extension.png')
  },
  tricep_kickback: {
    name: 'Tricep Kickback',
    category: 'Triceps',
    muscles: 'Triceps',
    cues: ['Hinge forward', 'Upper arm parallel to floor', 'Extend fully', 'Squeeze at top'],
    media: require('../../training-fit-library/triceps/kickbacks.png')
  },
  tricep_skullcrusher: {
    name: 'Skull Crusher',
    category: 'Triceps',
    muscles: 'Triceps',
    cues: ['Bar to forehead', 'Elbows stationary', 'Full extension', 'Control descent'],
    media: require('../../training-fit-library/triceps/barbell-skull-crusher.png')
  },
  tricep_dip: {
    name: 'Tricep Dip',
    category: 'Triceps',
    muscles: 'Triceps, chest',
    cues: ['Stay upright', 'Elbows back', 'Full depth', 'Full lockout'],
    media: require('../../training-fit-library/chest/dips.png')
  },

  // ABS
  crunch: {
    name: 'Crunch',
    category: 'Abs',
    muscles: 'Upper abs',
    cues: ['Hands behind head', 'Lift shoulders off ground', 'Squeeze at top', 'Control descent'],
    media: require('../../training-fit-library/abs/crunches.png')
  },
  hanging_knee_raise: {
    name: 'Hanging Knee Raise',
    category: 'Abs',
    muscles: 'Lower abs',
    cues: ['Hang from bar', 'Raise knees to chest', 'Control swing', 'Squeeze at top'],
    media: require('../../training-fit-library/abs/hanging-knee-raise.png')
  },
  hanging_leg_raise: {
    name: 'Hanging Leg Raise',
    category: 'Abs',
    muscles: 'Lower abs',
    cues: ['Hang from bar', 'Raise straight legs', 'Control swing', 'Squeeze at top'],
    media: require('../../training-fit-library/abs/hanging-leg-curl.png')
  },
  plank: {
    name: 'Plank',
    category: 'Abs',
    muscles: 'Core',
    cues: ['Forearms on floor', 'Body straight', 'Squeeze abs', 'Hold position'],
    media: require('../../training-fit-library/abs/crunches.png')
  },
  situp_decline: {
    name: 'Decline Sit-up',
    category: 'Abs',
    muscles: 'Abs',
    cues: ['Feet hooked at top', 'Lower back flat', 'Full ROM', 'Control movement'],
    media: require('../../training-fit-library/abs/decline-sit-ups.png')
  },
  bicycle_crunch: {
    name: 'Bicycle Crunch',
    category: 'Abs',
    muscles: 'Abs, obliques',
    cues: ['Hands behind head', 'Elbow to opposite knee', 'Alternate sides', 'Control movement'],
    media: require('../../training-fit-library/abs/bicycle-crunches.png')
  },
  ab_wheel: {
    name: 'Ab Wheel Rollout',
    category: 'Abs',
    muscles: 'Abs, core',
    cues: ['Start on knees', 'Roll out slowly', 'Keep core tight', 'Don\'t let hips sag'],
    media: require('../../training-fit-library/abs/crunches.png')
  },

  // MISSING ALTERNATIVES - Shoulders
  rear_delt_fly_machine: {
    name: 'Rear Delt Machine Fly',
    category: 'Shoulders',
    muscles: 'Rear delts',
    cues: ['Chest against pad', 'Arms straight', 'Squeeze at back', 'Control return'],
    media: require('../../training-fit-library/shoulders/reverse-butterfly.png')
  },
  lateral_raise_cable: {
    name: 'Cable Lateral Raise',
    category: 'Shoulders',
    muscles: 'Side delts',
    cues: ['Cable at low position', 'Lead with elbow', 'Stop at shoulder height', 'Control descent'],
    media: require('../../training-fit-library/shoulders/lateral-raise.png')
  },
  lateral_raise_machine: {
    name: 'Machine Lateral Raise',
    category: 'Shoulders',
    muscles: 'Side delts',
    cues: ['Adjust seat height', 'Lead with elbows', 'Stop at shoulder height', 'Control descent'],
    media: require('../../training-fit-library/shoulders/lateral-raise.png')
  },
  shoulder_press_bb: {
    name: 'Barbell Shoulder Press',
    category: 'Shoulders',
    muscles: 'Shoulders, triceps',
    cues: ['Bar at collarbone', 'Press overhead', 'Full lockout', 'Control descent'],
    media: require('../../training-fit-library/shoulders/dumbbell-shoulder-press.png')
  },

  // MISSING ALTERNATIVES - Back
  row_dumbbell: {
    name: 'Dumbbell Row',
    category: 'Back',
    muscles: 'Lats, upper back',
    cues: ['One hand on bench', 'Pull to hip', 'Squeeze at top', 'Full stretch'],
    media: require('../../training-fit-library/back/incline-dumbell-row.png')
  },
  row_machine: {
    name: 'Machine Row',
    category: 'Back',
    muscles: 'Mid back, lats',
    cues: ['Chest against pad', 'Pull handles back', 'Squeeze shoulder blades', 'Control return'],
    media: require('../../training-fit-library/back/cable-row.png')
  },

  // MISSING ALTERNATIVES - Forearms
  wrist_curl_cable: {
    name: 'Cable Wrist Curl',
    category: 'Biceps',
    muscles: 'Forearm flexors',
    cues: ['Low cable position', 'Forearms on thighs', 'Curl wrists up', 'Full ROM'],
    media: require('../../training-fit-library/biceps/barbell-curls.png')
  },
  farmers_walk: {
    name: 'Farmer\'s Walk',
    category: 'Biceps',
    muscles: 'Forearms, grip, core',
    cues: ['Heavy dumbbells at sides', 'Walk with control', 'Shoulders back', 'Core tight'],
    media: require('../../training-fit-library/biceps/barbell-curls.png')
  },

  // MISSING ALTERNATIVES - Legs
  rdl_dumbbell: {
    name: 'Dumbbell RDL',
    category: 'Legs',
    muscles: 'Hamstrings, glutes',
    cues: ['DBs in front of thighs', 'Hinge at hips', 'Feel hamstring stretch', 'Squeeze glutes at top'],
    media: require('../../training-fit-library/back/dumbbell-romanian-deadlift.png')
  },
  glute_ham_raise: {
    name: 'Glute Ham Raise',
    category: 'Legs',
    muscles: 'Hamstrings, glutes',
    cues: ['Pad at mid-thigh', 'Lower controlled', 'Drive through hamstrings', 'Squeeze at top'],
    media: require('../../training-fit-library/legs/lying-leg-curl.png')
  },
};

// Export exercise categories for filtering
export const exerciseCategories = ['All', 'Chest', 'Back', 'Shoulders', 'Legs', 'Biceps', 'Triceps', 'Abs'];

// Helper function to get exercises by category
export const getExercisesByCategory = (category) => {
  if (category === 'All') {
    return Object.entries(exerciseDB).map(([id, data]) => ({ id, ...data }));
  }
  return Object.entries(exerciseDB)
    .filter(([_, data]) => data.category === category)
    .map(([id, data]) => ({ id, ...data }));
};
