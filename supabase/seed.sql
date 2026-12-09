-- ============================================================================
-- ATHLIX — Seed Data for Sports, Muscle Groups, Goals, Exercises & Programs
-- Run after 001_initial_schema.sql in your Supabase SQL Editor.
-- ============================================================================

insert into public.sports (slug, name, category, tagline, overview, image_url, required_abilities)
values
  ('basketball', 'Basketball', 'Court & Vertical Power', 'Explosive takeoff, lateral containment, and 4-quarter repeatability.', 'Basketball demands rapid vertical force production, repeated high-intensity decelerations, and resilient ankle-knee mechanics.', '/images/sport-basketball.jpg', array['Reactive vertical jump', 'Lateral shuffle & braking', 'Core anti-rotation stability', 'Ankle stiffness']),
  ('football', 'Football', 'Field & Repeat-Sprint', 'First-step acceleration, sharp change of direction, and 90-minute engine.', 'Football combines high-volume aerobic movement with explosive sprint bursts and unilateral kicking power.', '/images/sport-football.jpg', array['Linear sprint mechanics', 'Eccentric hamstring durability', 'Interval recovery capacity', 'Single-leg balance']),
  ('cricket', 'Cricket', 'Rotational & Skill Endurance', 'Rotational velocity, shoulder durability, and sharp multi-hour readiness.', 'Cricket blends explosive rotational power for batting and bowling with sustained concentration and shoulder protection.', '/images/sport-cricket.svg', array['Thoracic rotation', 'Rotator cuff & scapular control', 'Short-shuttle acceleration', 'Lumbar core bracing']),
  ('volleyball', 'Volleyball', 'Aerial & Reactive Court', 'Approach jump height, overhead shoulder health, and rapid floor defense.', 'Volleyball emphasizes elastic approach height, soft landings, and healthy overhead shoulder mechanics.', '/images/sport-volleyball.svg', array['Elastic triple extension', 'Soft landing control', 'Overhead shoulder stability', 'Defensive posture endurance']),
  ('badminton', 'Badminton', 'High-Speed Racket', 'Split-step lightning, deep lunge recovery, and wrist-shoulder snap.', 'Badminton requires split-second reaction, deep front-court lunges, fast rear-court recovery, and crisp forearm whip speed.', '/images/sport-badminton.svg', array['Split-step footwork', 'Deep eccentric lunge power', 'Hip mobility', 'Shoulder rotation balance']),
  ('athletics', 'Athletics', 'Track & Field Performance', 'Maximal sprint velocity, elastic rhythm, and force-to-weight efficiency.', 'Athletics covers sprinting, jumping, and track endurance grounded in crisp biomechanics and structured progression.', '/images/sport-athletics.svg', array['Drive-phase projection', 'Ankle-foot stiffness', 'Posterior chain strength', 'Tempo pacing'])
on conflict (slug) do nothing;

insert into public.muscle_groups (slug, name, body_region, description)
values
  ('quadriceps', 'Quadriceps', 'Lower Body', 'Primary knee extensors for jumping, squatting, and deceleration.'),
  ('hamstrings', 'Hamstrings', 'Lower Body', 'Posterior thigh muscles vital for sprinting speed and knee deceleration.'),
  ('glutes', 'Glutes', 'Lower Body', 'Hip extensors and stabilizers powering takeoff and lateral cuts.'),
  ('calves', 'Calves & Achilles', 'Lower Body', 'Reactive ankle propulsion and tendon stiffness.'),
  ('core', 'Core & Trunk', 'Midsection', 'Anti-rotation and spinal stabilization transferring force between limbs.'),
  ('shoulders', 'Shoulders & Rotator Cuff', 'Upper Body', 'Overhead stability and throwing deceleration.'),
  ('back', 'Upper & Mid Back', 'Upper Body', 'Scapular control and pulling strength.'),
  ('hips', 'Hip Flexors & Adductors', 'Pelvic Complex', 'Multi-directional stride length and groin resilience.'),
  ('forearms', 'Forearms & Grip', 'Upper Body', 'Racket whip, bat control, and carrying grip strength.')
on conflict (slug) do nothing;

insert into public.goals (slug, name, mode, description)
values
  ('jumping-ability', 'Jumping Ability', 'athlete', 'Reactive vertical takeoff and safe landing absorption.'),
  ('speed', 'Speed', 'athlete', 'First-step acceleration and sprint mechanics.'),
  ('agility', 'Agility', 'athlete', 'Rapid deceleration and multi-directional footwork.'),
  ('endurance', 'Endurance', 'both', 'Aerobic engine and sustained work capacity.'),
  ('coordination', 'Coordination', 'athlete', 'Neuromuscular timing and movement rhythm.'),
  ('strength', 'Strength', 'both', 'Foundational force production and joint resilience.'),
  ('mobility', 'Mobility', 'both', 'Active range of motion across major joints.'),
  ('flexibility', 'Flexibility', 'everyday', 'Relaxed tissue length and posture restoration.'),
  ('balance', 'Balance', 'both', 'Single-leg stability and proprioceptive control.'),
  ('wellbeing', 'General Fitness & Wellbeing', 'everyday', 'Sustainable daily energy and holistic movement health.')
on conflict (slug) do nothing;

insert into public.exercises (slug, name, exercise_type, difficulty, equipment, target_muscles, media_image_url, duration_hint, description, instructions, common_mistakes, safety_instructions, coaching_cue)
values
  ('countermovement-box-jump', 'Countermovement Box Jump', 'plyometrics', 'intermediate', array['plyo_box','bodyweight'], array['quadriceps','glutes','calves'], '/images/ex-plyo.jpg', '3-4 sets x 5 reps', 'Develops rapid lower-body rate of force development and quiet landing absorption.', array['Stand behind box hip-width apart.','Swing arms back into quarter-squat.','Drive explosively through floor and land softly.','Step down one foot at a time.'], array['Choosing an overly tall box.','Stiff noisy landings.'], array['Use non-slip box surface.','Always step down instead of jumping backward.'], 'Explode up fast, land as quiet as snow.'),
  ('lateral-skater-bound', 'Lateral Skater Bound & Stick', 'agility', 'beginner', array['bodyweight','agility_cones'], array['glutes','quadriceps','hips','calves'], '/images/ex-agility.svg', '3 sets x 6 each side', 'Builds frontal-plane propulsion and single-leg deceleration.', array['Balance on one leg in hinge.','Bound laterally to opposite foot.','Freeze landing for 2 full seconds.'], array['Rushing side-to-side without balance.'], array['Keep landing knee aligned over toes.'], 'Push the floor away laterally, then freeze the landing.'),
  ('goblet-squat-tempo', '3-Second Tempo Goblet Squat', 'strength', 'beginner', array['dumbbells','kettlebell'], array['quadriceps','glutes','core','back'], '/images/ex-strength.jpg', '3-4 sets x 8-10 reps', 'Reinforces upright torso posture, hip depth, and knee control.', array['Hold weight against chest.','Lower over 3 seconds.','Pause 1 second and drive up.'], array['Heels lifting off floor.'], array['Maintain neutral spine throughout.'], 'Pull yourself down smoothly between your hips.'),
  ('worlds-greatest-stretch', 'World''s Greatest Thoracic & Hip Flow', 'mobility', 'beginner', array['bodyweight'], array['hips','hamstrings','back','shoulders'], '/images/ex-mobility.svg', '2 sets x 5 each side', 'Full-body active mobility opening hips, hamstrings, and thoracic spine.', array['Step into deep lunge.','Drop inside elbow toward ankle.','Rotate chest toward front knee and reach up.'], array['Rushing without breathing.'], array['Move only in pain-free range.'], 'Reach tall through fingertips and breathe into the ribcage.')
on conflict (slug) do nothing;
