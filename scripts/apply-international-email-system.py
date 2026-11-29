from pathlib import Path
import re
import shutil
from datetime import datetime

ROOT = Path.cwd()

TEMPLATES = ROOT / "src/lib/email/leadEmailTemplates.js"
DESIGN = ROOT / "src/lib/email/emailDesignSystem.js"
LEAD_ROUTE = ROOT / "app/api/crm/enqueue-lead-sequence/route.js"
ADVANCE_ROUTE = ROOT / "app/api/cron/advance-sequences/route.js"

FILES = [TEMPLATES, DESIGN, LEAD_ROUTE, ADVANCE_ROUTE]

for path in FILES:
    if not path.exists():
        raise SystemExit(f"ERRO: arquivo não encontrado: {path}")

stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
backup_dir = ROOT / f".email-backup-{stamp}"
backup_dir.mkdir()

for path in FILES:
    destination = backup_dir / path.relative_to(ROOT)
    destination.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, destination)

print(f"Backup criado em: {backup_dir}")


EN_LEAD = [
    (
        "I need to tell you why I wrote this book",
        "For a long time, I kept this part of my story to myself.",
        """There was a season when rejection made me question everything about myself.

I kept going through the motions. I worked, talked to people, and tried to look strong. But inside, I was still asking the same question: Why was I not enough?

That question did more damage than the breakup itself.

I wrote this book because I eventually discovered that healing did not begin when I understood her decision. It began when I stopped allowing her decision to define my value.""",
        "Tomorrow, I will tell you about the question that kept me trapped longer than it should have."
    ),
    (
        "The question that kept me trapped",
        "I thought one answer would finally set me free.",
        """I replayed conversations in my mind.

I searched for the moment when everything changed. I compared myself to another man. I believed that if I could understand exactly why it happened, the pain would finally make sense.

But every answer created another question.

The wall in front of me was not the lack of information. It was my belief that her explanation was required before I could move forward.""",
        "In the next email, I will share the realization that changed the direction of my recovery."
    ),
    (
        "The realization that changed everything",
        "Her decision was not a verdict on my worth.",
        """One day, I finally understood something I had been unable to see.

The deepest wound was not that she chose another path.

The deepest wound was that I had allowed that choice to become evidence that I was less valuable.

That was the turning point.

I could not control what she chose, but I could decide whether I would continue abandoning myself because of it.""",
        "Tomorrow, I will show you what began to change when I made that decision."
    ),
    (
        "What changed when I stopped chasing answers",
        "The benefits reached far beyond the relationship.",
        """When I stopped building my life around unanswered questions, small things began to change.

I slept with less anxiety.

I stopped checking for signs.

I started thinking more clearly.

I became more disciplined with my body, my time, and my decisions.

Healing was no longer about getting her back. It became about getting myself back.""",
        "The next email is about the decision you may be postponing right now."
    ),
    (
        "You can wait another year—or begin today",
        "Time passes even when nothing changes.",
        """You can spend another year hoping that time alone will remove the pain.

Or you can begin rebuilding with direction.

The book was written to help you understand what rejection does to identity, self-respect, focus, and hope—and how to reclaim each one.

You do not need to feel completely ready.

You only need to stop choosing the same pain every day.""",
        "Tomorrow, I will tell you about a habit that looks harmless but keeps many men emotionally attached."
    ),
    (
        "I watched a man open her profile again",
        "He closed it. Five minutes later, he opened it again.",
        """I knew exactly what he was looking for.

A clue.

A change.

Something that would confirm she missed him—or prove that the other man was not better.

But social media rarely gives closure. It gives fragments, and the mind turns those fragments into new stories.

The problem is not the profile.

The problem is using her life to measure your worth.""",
        "Next, I want to talk about the comparison that slowly destroys a man’s confidence."
    ),
    (
        "What does he have that I do not?",
        "That question has no winning answer.",
        """If you decide he is better, you feel defeated.

If you decide you are better, you still remain emotionally tied to the competition.

Either way, your attention stays on him instead of your own rebuilding.

Your recovery does not begin when you defeat another man in your mind.

It begins when you stop treating your life like a comparison.""",
        "Tomorrow: the kind of hope that quietly becomes a prison."
    ),
    (
        "Hope can become a prison",
        "Not every form of hope is helping you heal.",
        """Hope is powerful when it moves you forward.

But hope becomes dangerous when it keeps your life suspended.

Maybe she will return.

Maybe she will regret it.

Maybe one message will change everything.

Meanwhile, months pass and your identity remains attached to a possibility you cannot control.

Acceptance is not giving up. It is refusing to remain imprisoned by an outcome that does not belong to you.""",
        "Next, I will show you the lie rejection tries to make you believe."
    ),
    (
        "The lie rejection tells every man",
        "It sounds personal, but it is not the truth.",
        """Rejection says: You were not enough.

It says: Someone else had what you lacked.

It says: Your best years are behind you.

Those thoughts can feel true because they are connected to pain. But pain is not proof.

Someone choosing another direction does not remove your character, experience, ability, purpose, or future.""",
        "Tomorrow: how self-worth actually returns."
    ),
    (
        "Self-worth does not return through one big moment",
        "It returns through small promises kept.",
        """You rebuild self-respect when you stop begging for attention.

When you sleep instead of checking her profile.

When you train your body.

When you complete what you said you would complete.

When you speak to yourself with honesty instead of humiliation.

Confidence is not a speech. It is evidence you create through repeated action.""",
        "Next, I will tell you why the end of the relationship does not have to become the end of you."
    ),
    (
        "What ended was a relationship—not your future",
        "Pain often makes the ending feel larger than it is.",
        """A relationship ended.

Your capacity to love did not.

Your ability to grow did not.

Your potential to build a meaningful life did not.

Your future was not canceled because one chapter closed.

But you must stop reading the same final page if you want to begin the next one.""",
        "Tomorrow: what happens when you finally return to yourself."
    ),
    (
        "The day your energy comes back",
        "It begins when you stop trying to prove something to her.",
        """So much energy is lost trying to be seen by someone who has already turned away.

You imagine the success she might notice.

The photo she might react to.

The change that might make her reconsider.

But rebuilding for her keeps her at the center of your life.

Rebuilding for yourself gives your life back to you.""",
        "Next, I will share the quiet sentence that marks the real turning point."
    ),
    (
        "The quiet decision that changes everything",
        "It is not dramatic, but it is powerful.",
        """The turning point is rarely a perfect morning when all the pain disappears.

It is usually one private decision:

I may have been left, but I will not continue abandoning myself.

That sentence changes where you place your attention.

It changes what you tolerate.

It changes what you do next.""",
        "Tomorrow: why pain is a season, not an identity."
    ),
    (
        "You are not destroyed",
        "You are in the middle of rebuilding.",
        """There may still be difficult nights.

Certain memories may still appear without warning.

That does not mean you are failing.

Healing is not the absence of emotion. It is the growing ability to feel without losing your direction.

Pain can describe this season. It does not have to name the rest of your life.""",
        "Tomorrow, I will send you one final invitation."
    ),
    (
        "Your next chapter can begin today",
        "The first step does not need to be dramatic.",
        """You have now seen the central truth behind this entire sequence:

Her decision does not determine your value.

But understanding that idea is only the beginning. You still need a process for rebuilding identity, discipline, clarity, and direction.

That is what I organized inside the book.

You can continue carrying this alone, or you can take the first structured step today.""",
        "Do not wait until you feel no pain. Begin so the pain no longer controls your direction."
    ),
]


ES_LEAD = [
    (
        "Necesito contarte por qué escribí este libro",
        "Durante mucho tiempo guardé esta parte de mi historia.",
        """Hubo una etapa en la que el rechazo me hizo cuestionar todo sobre mí.

Seguía trabajando, hablando con la gente e intentando parecer fuerte. Pero por dentro repetía la misma pregunta: ¿Por qué no fui suficiente?

Esa pregunta me hizo más daño que el final de la relación.

Escribí este libro porque descubrí que la sanación no comenzó cuando entendí su decisión. Comenzó cuando dejé de permitir que su decisión definiera mi valor.""",
        "Mañana te contaré cuál fue la pregunta que me mantuvo atrapado más tiempo del necesario."
    ),
    (
        "La pregunta que me mantuvo atrapado",
        "Creía que una respuesta finalmente me liberaría.",
        """Repetía conversaciones en mi mente.

Buscaba el momento exacto en que todo cambió. Me comparaba con otro hombre. Pensaba que, si lograba entender por qué ocurrió, el dolor finalmente tendría sentido.

Pero cada respuesta creaba otra pregunta.

El muro frente a mí no era la falta de información. Era la creencia de que necesitaba su explicación para poder avanzar.""",
        "En el próximo correo compartiré la comprensión que cambió el rumbo de mi recuperación."
    ),
    (
        "La comprensión que lo cambió todo",
        "Su decisión no era una sentencia sobre mi valor.",
        """Un día comprendí algo que antes no lograba ver.

La herida más profunda no era que ella hubiera elegido otro camino.

La herida más profunda era que yo había convertido esa elección en una prueba de que valía menos.

Ese fue el punto de cambio.

No podía controlar su elección, pero sí podía decidir si seguiría abandonándome por causa de ella.""",
        "Mañana te mostraré lo que comenzó a cambiar después de tomar esa decisión."
    ),
    (
        "Lo que cambió cuando dejé de perseguir respuestas",
        "Los beneficios fueron mucho más allá de la relación.",
        """Cuando dejé de construir mi vida alrededor de preguntas sin respuesta, pequeñas cosas comenzaron a cambiar.

Dormía con menos ansiedad.

Dejé de buscar señales.

Empecé a pensar con más claridad.

Me volví más disciplinado con mi cuerpo, mi tiempo y mis decisiones.

Sanar dejó de significar recuperarla. Comenzó a significar recuperarme a mí mismo.""",
        "El próximo correo trata sobre la decisión que quizá estás posponiendo."
    ),
    (
        "Puedes esperar otro año o comenzar hoy",
        "El tiempo pasa incluso cuando nada cambia.",
        """Puedes pasar otro año esperando que el tiempo elimine el dolor por sí solo.

O puedes comenzar a reconstruirte con dirección.

El libro fue escrito para ayudarte a entender lo que el rechazo hace con la identidad, el respeto propio, el enfoque y la esperanza, y cómo recuperar cada uno.

No necesitas sentirte completamente listo.

Solo necesitas dejar de elegir el mismo dolor todos los días.""",
        "Mañana te hablaré de un hábito que parece inofensivo, pero mantiene a muchos hombres emocionalmente atados."
    ),
    (
        "Vi a un hombre abrir su perfil otra vez",
        "Lo cerró. Cinco minutos después, volvió a abrirlo.",
        """Yo sabía exactamente lo que estaba buscando.

Una señal.

Un cambio.

Algo que confirmara que ella lo extrañaba o demostrara que el otro hombre no era mejor.

Pero las redes sociales casi nunca ofrecen cierre. Ofrecen fragmentos, y la mente convierte esos fragmentos en nuevas historias.

El problema no es el perfil.

El problema es usar la vida de ella para medir tu valor.""",
        "Después hablaremos de la comparación que destruye lentamente la confianza de un hombre."
    ),
    (
        "¿Qué tiene él que yo no tengo?",
        "Esa pregunta no tiene una respuesta ganadora.",
        """Si decides que él es mejor, te sientes derrotado.

Si decides que tú eres mejor, continúas emocionalmente unido a la competencia.

En ambos casos, tu atención sigue puesta en él y no en tu reconstrucción.

Tu recuperación no comienza cuando derrotas a otro hombre en tu mente.

Comienza cuando dejas de tratar tu vida como una comparación.""",
        "Mañana: la clase de esperanza que silenciosamente se convierte en prisión."
    ),
    (
        "La esperanza también puede ser una prisión",
        "No toda esperanza te está ayudando a sanar.",
        """La esperanza es poderosa cuando te impulsa hacia adelante.

Pero se vuelve peligrosa cuando deja tu vida suspendida.

Tal vez ella vuelva.

Tal vez se arrepienta.

Tal vez un mensaje cambie todo.

Mientras tanto, pasan los meses y tu identidad permanece atada a una posibilidad que no controlas.

Aceptar no es rendirse. Es negarte a seguir preso de un resultado que no te pertenece.""",
        "Después te mostraré la mentira que el rechazo intenta hacerte creer."
    ),
    (
        "La mentira que el rechazo le cuenta a todo hombre",
        "Parece personal, pero no es la verdad.",
        """El rechazo dice: no fuiste suficiente.

Dice: otro hombre tenía lo que a ti te faltaba.

Dice: tus mejores años quedaron atrás.

Esos pensamientos parecen verdaderos porque están conectados al dolor. Pero el dolor no es una prueba.

Que alguien elija otro camino no elimina tu carácter, tu experiencia, tu capacidad, tu propósito ni tu futuro.""",
        "Mañana: cómo regresa realmente la autoestima."
    ),
    (
        "La autoestima no vuelve en un solo momento",
        "Regresa mediante pequeñas promesas cumplidas.",
        """Reconstruyes el respeto propio cuando dejas de rogar atención.

Cuando duermes en lugar de revisar su perfil.

Cuando cuidas tu cuerpo.

Cuando terminas lo que dijiste que terminarías.

Cuando te hablas con honestidad en lugar de humillarte.

La confianza no es un discurso. Es evidencia creada mediante acciones repetidas.""",
        "Después te contaré por qué el final de la relación no tiene que ser tu final."
    ),
    (
        "Terminó una relación, no tu futuro",
        "El dolor hace que el final parezca más grande de lo que es.",
        """Terminó una relación.

Tu capacidad de amar no terminó.

Tu capacidad de crecer no terminó.

Tu posibilidad de construir una vida con sentido no terminó.

Tu futuro no fue cancelado porque un capítulo se cerró.

Pero debes dejar de leer la misma última página para poder comenzar la siguiente.""",
        "Mañana: lo que ocurre cuando finalmente vuelves a ti."
    ),
    (
        "El día en que recuperas tu energía",
        "Comienza cuando dejas de intentar demostrarle algo.",
        """Se pierde mucha energía intentando ser visto por alguien que ya decidió mirar hacia otro lado.

Imaginas el éxito que ella podría notar.

La foto a la que podría reaccionar.

El cambio que podría hacerla reconsiderar.

Pero reconstruirte para ella la mantiene en el centro de tu vida.

Reconstruirte para ti te devuelve tu vida.""",
        "Después compartiré la frase silenciosa que marca el verdadero punto de cambio."
    ),
    (
        "La decisión silenciosa que cambia todo",
        "No es dramática, pero es poderosa.",
        """El punto de cambio rara vez es una mañana perfecta en la que desaparece todo el dolor.

Normalmente es una decisión privada:

Puede que me hayan dejado, pero yo no voy a seguir abandonándome.

Esa frase cambia dónde colocas tu atención.

Cambia lo que toleras.

Cambia lo que haces después.""",
        "Mañana: por qué el dolor es una etapa y no una identidad."
    ),
    (
        "No estás destruido",
        "Estás en medio de una reconstrucción.",
        """Todavía pueden existir noches difíciles.

Algunos recuerdos pueden aparecer sin aviso.

Eso no significa que estés fracasando.

Sanar no es dejar de sentir. Es aumentar tu capacidad de sentir sin perder la dirección.

El dolor puede describir esta etapa. No tiene que nombrar el resto de tu vida.""",
        "Mañana recibirás una última invitación."
    ),
    (
        "Tu próximo capítulo puede comenzar hoy",
        "El primer paso no necesita ser dramático.",
        """Ya has visto la verdad central detrás de esta secuencia:

Su decisión no determina tu valor.

Pero comprender esa idea es apenas el comienzo. También necesitas un proceso para reconstruir identidad, disciplina, claridad y dirección.

Eso es lo que organicé dentro del libro.

Puedes continuar cargando todo solo o dar hoy el primer paso estructurado.""",
        "No esperes hasta dejar de sentir dolor. Comienza para que el dolor deje de controlar tu dirección."
    ),
]


EN_MANUAL = [
    ("Why knowing the truth is not always enough", "Information does not automatically create transformation.", "You may already understand that her decision does not define your worth.\n\nBut understanding and living are different things.\n\nReal change begins when the new belief enters your daily decisions: what you check, what you tolerate, what you repeat, and what you stop doing.", "Tomorrow: the first objection men use to delay rebuilding."),
    ("I do not have time to deal with this right now", "Avoidance often disguises itself as responsibility.", "You may be busy with work, family, bills, and obligations.\n\nBut unresolved pain does not wait quietly. It affects sleep, focus, patience, confidence, and future relationships.\n\nRebuilding does not require abandoning your responsibilities. It requires stopping the pain from silently controlling them.", "Next: what to do when you believe nothing can really help."),
    ("What if nothing changes?", "That fear is understandable, but it can become an excuse.", "You may have tried distraction, silence, dating again, working harder, or pretending it no longer matters.\n\nThose approaches often fail because they manage symptoms without rebuilding identity.\n\nA structured process is different from simply waiting to feel better.", "Tomorrow: why strong men still need direction."),
    ("Strong men do not ask for help—right?", "That belief has trapped many men for years.", "Strength is not the ability to suffer indefinitely without speaking.\n\nStrength is the ability to face what is happening, accept responsibility for the next step, and choose tools that move you forward.\n\nSilence can look strong while quietly destroying clarity.", "Next: the private cost of pretending you are fine."),
    ("The cost of saying I am fine", "People may believe you. Your body often does not.", "You can smile, work, joke, and still carry tension into every quiet moment.\n\nPretending protects your image, but it does not rebuild your inner life.\n\nYou do not have to announce your pain to everyone. But you do need to stop lying to yourself about its cost.", "Tomorrow: why a new relationship is not always a new beginning."),
    ("A new relationship will not automatically heal the old wound", "Unhealed beliefs travel with you.", "You can meet someone new and still compare, fear abandonment, seek constant reassurance, or react to wounds created by someone else.\n\nMoving on is not the same as rebuilding.\n\nA healthy next chapter requires more than a new person. It requires a stronger version of you.", "Next: the mistake of trying to make her regret losing you."),
    ("Trying to make her regret it keeps her in control", "Your success becomes another message directed at her.", "You train so she notices.\n\nYou post so she reacts.\n\nYou improve so she questions her choice.\n\nThat may feel like motivation, but it still places her at the center.\n\nThe real victory is building a life that no longer requires her attention.", "Tomorrow: the difference between distraction and recovery."),
    ("Distraction is not the same as recovery", "Feeling nothing for a few hours is not the same as healing.", "Entertainment, work, alcohol, travel, or a new relationship can temporarily quiet the mind.\n\nBut what returns in silence still needs to be faced.\n\nRecovery gives you the ability to be alone without being consumed.", "Next: the question to ask instead of Why did she do this?"),
    ("Ask this instead of Why did she do this?", "A better question creates a better direction.", "Instead of asking why she chose what she chose, ask:\n\nWhat do I need to rebuild so this experience does not define my future?\n\nThat question returns power to you because it focuses on decisions you can actually make.", "Tomorrow: how to know whether you are progressing."),
    ("Three signs that you are rebuilding", "Progress is often quieter than people expect.", "You are progressing when you check less, compare less, and keep more promises to yourself.\n\nYou are progressing when memories still hurt but no longer decide your entire day.\n\nYou are progressing when your future begins to feel larger than your past.", "Next: why one bad day does not erase your progress."),
    ("One difficult day does not mean you are back at the beginning", "Recovery is not a straight line.", "A memory, date, song, or unexpected message can reopen emotion.\n\nThat does not erase the work you have done.\n\nThe goal is not to become incapable of feeling. The goal is to stop losing yourself whenever emotion appears.", "Tomorrow: the discipline that protects emotional recovery."),
    ("Emotional recovery needs boundaries", "What you repeatedly allow will repeatedly affect you.", "Boundaries may mean muting an account, ending unnecessary conversations, refusing late-night checking, or declining information from mutual friends.\n\nA boundary is not revenge.\n\nIt is a structure that protects the direction you have chosen.", "Next: why your future deserves more attention than her present."),
    ("Your future needs your attention now", "Every hour spent studying her life is taken from your own.", "There is a version of your life that cannot be built while your attention remains trapped in the past.\n\nYour health, work, faith, relationships, and purpose need the energy you have been giving to unanswered questions.", "Tomorrow: what the book was designed to help you do."),
    ("This is not a book about getting her back", "It is a book about getting yourself back.", "The goal is not manipulation, revenge, or appearing unaffected.\n\nThe goal is clarity, emotional discipline, self-respect, and a future no longer controlled by rejection.\n\nThat is the process organized inside the book.", "Tomorrow, I will send one final message about your decision."),
    ("You already know what continuing like this costs", "The remaining question is what you will choose next.", "You do not need another year of repeating the same questions.\n\nYou need a direction strong enough to interrupt the cycle.\n\nThe book cannot make the decision for you. But it can guide the decision once you make it.", "Start before the pain becomes the most familiar part of your life."),
]


ES_MANUAL = [
    ("Saber la verdad no siempre es suficiente", "La información no crea transformación automáticamente.", "Tal vez ya entiendes que su decisión no define tu valor.\n\nPero comprender algo y vivirlo son cosas diferentes.\n\nEl cambio real comienza cuando la nueva creencia entra en tus decisiones diarias: lo que revisas, lo que toleras, lo que repites y lo que decides dejar.", "Mañana: la primera objeción que muchos hombres usan para retrasar su reconstrucción."),
    ("Ahora no tengo tiempo para enfrentar esto", "La evasión muchas veces se disfraza de responsabilidad.", "Tal vez estás ocupado con trabajo, familia, cuentas y obligaciones.\n\nPero el dolor no resuelto no espera en silencio. Afecta el sueño, el enfoque, la paciencia, la confianza y las relaciones futuras.\n\nReconstruirte no exige abandonar tus responsabilidades. Exige impedir que el dolor las controle en secreto.", "Después: qué hacer cuando piensas que nada puede ayudarte."),
    ("¿Y si nada cambia?", "Ese miedo es comprensible, pero puede convertirse en excusa.", "Tal vez intentaste distraerte, guardar silencio, conocer a otra persona, trabajar más o fingir que ya no importa.\n\nEsos caminos suelen fallar porque administran síntomas sin reconstruir la identidad.\n\nUn proceso estructurado es diferente de simplemente esperar sentirte mejor.", "Mañana: por qué los hombres fuertes también necesitan dirección."),
    ("Los hombres fuertes no piden ayuda, ¿verdad?", "Esa creencia ha atrapado a muchos durante años.", "La fuerza no consiste en sufrir indefinidamente sin hablar.\n\nConsiste en enfrentar lo que ocurre, asumir responsabilidad por el próximo paso y elegir herramientas que te hagan avanzar.\n\nEl silencio puede parecer fuerte mientras destruye lentamente la claridad.", "Después: el costo privado de fingir que estás bien."),
    ("El costo de decir estoy bien", "La gente puede creerte. Tu cuerpo muchas veces no.", "Puedes sonreír, trabajar, bromear y aun así llevar tensión a cada momento de silencio.\n\nFingir protege tu imagen, pero no reconstruye tu vida interior.\n\nNo tienes que contarle tu dolor a todo el mundo. Pero debes dejar de mentirte sobre su costo.", "Mañana: por qué una nueva relación no siempre es un nuevo comienzo."),
    ("Una nueva relación no sana automáticamente la herida anterior", "Las creencias no sanadas viajan contigo.", "Puedes conocer a alguien nuevo y aun así comparar, temer el abandono, buscar confirmación constante o reaccionar a heridas causadas por otra persona.\n\nSeguir adelante no es lo mismo que reconstruirte.\n\nUn próximo capítulo saludable necesita más que una persona nueva. Necesita una versión más fuerte de ti.", "Después: el error de intentar hacer que ella se arrepienta."),
    ("Intentar que se arrepienta mantiene su control", "Tu éxito se convierte en otro mensaje dirigido a ella.", "Entrenas para que lo note.\n\nPublicas para que reaccione.\n\nMejoras para que cuestione su decisión.\n\nEso puede parecer motivación, pero todavía la coloca en el centro.\n\nLa verdadera victoria es construir una vida que ya no necesite su atención.", "Mañana: la diferencia entre distracción y recuperación."),
    ("Distraerte no es lo mismo que recuperarte", "No sentir durante unas horas no significa sanar.", "El entretenimiento, el trabajo, el alcohol, los viajes o una nueva relación pueden silenciar temporalmente la mente.\n\nPero lo que vuelve en el silencio todavía necesita ser enfrentado.\n\nRecuperarte significa poder estar solo sin ser consumido.", "Después: la pregunta que debes hacer en lugar de ¿por qué hizo esto?"),
    ("Pregunta esto en lugar de ¿por qué lo hizo?", "Una pregunta mejor crea una dirección mejor.", "En lugar de preguntar por qué ella eligió lo que eligió, pregunta:\n\n¿Qué necesito reconstruir para que esta experiencia no defina mi futuro?\n\nEsa pregunta te devuelve poder porque se concentra en decisiones que realmente puedes tomar.", "Mañana: cómo saber si estás avanzando."),
    ("Tres señales de que te estás reconstruyendo", "El progreso suele ser más silencioso de lo que imaginas.", "Estás avanzando cuando revisas menos, comparas menos y cumples más promesas hechas a ti mismo.\n\nEstás avanzando cuando los recuerdos todavía duelen, pero ya no deciden todo tu día.\n\nEstás avanzando cuando tu futuro comienza a sentirse más grande que tu pasado.", "Después: por qué un día difícil no elimina tu progreso."),
    ("Un día difícil no significa que volviste al comienzo", "La recuperación no es una línea recta.", "Un recuerdo, una fecha, una canción o un mensaje inesperado puede despertar emociones.\n\nEso no borra el trabajo que ya hiciste.\n\nEl objetivo no es dejar de sentir. Es dejar de perderte cada vez que aparece una emoción.", "Mañana: la disciplina que protege la recuperación emocional."),
    ("La recuperación emocional necesita límites", "Lo que permites repetidamente te afecta repetidamente.", "Los límites pueden significar silenciar una cuenta, terminar conversaciones innecesarias, dejar de revisar de madrugada o rechazar información de amigos en común.\n\nUn límite no es venganza.\n\nEs una estructura que protege la dirección que elegiste.", "Después: por qué tu futuro merece más atención que su presente."),
    ("Tu futuro necesita tu atención ahora", "Cada hora dedicada a estudiar su vida se la quitas a la tuya.", "Existe una versión de tu vida que no puede construirse mientras tu atención permanece atrapada en el pasado.\n\nTu salud, trabajo, fe, relaciones y propósito necesitan la energía que entregaste a preguntas sin respuesta.", "Mañana: lo que el libro fue diseñado para ayudarte a hacer."),
    ("Este no es un libro para recuperarla", "Es un libro para recuperarte a ti.", "El objetivo no es manipular, vengarte ni aparentar que nada te afectó.\n\nEl objetivo es claridad, disciplina emocional, respeto propio y un futuro que ya no sea controlado por el rechazo.\n\nEse es el proceso organizado dentro del libro.", "Mañana recibirás un último mensaje sobre tu decisión."),
    ("Ya sabes cuánto cuesta continuar así", "La pregunta restante es qué elegirás ahora.", "No necesitas otro año repitiendo las mismas preguntas.\n\nNecesitas una dirección suficientemente fuerte para interrumpir el ciclo.\n\nEl libro no puede decidir por ti. Pero puede guiarte después de tomar la decisión.", "Comienza antes de que el dolor se convierta en la parte más familiar de tu vida."),
]


def js_array(items, indent="  "):
    rows = []
    for subject, title, body, ps in items:
        values = [subject, title, body, ps]
        encoded = []
        for value in values:
            escaped = (
                value.replace("\\", "\\\\")
                .replace("'", "\\'")
                .replace("\r", "")
                .replace("\n", "\\n")
            )
            encoded.append(f"'{escaped}'")
        rows.append(indent + "[" + ",".join(encoded) + "]")
    return "[\n" + ",\n".join(rows) + "\n]"


def replace_language_arrays(text, constant_name, en_items, es_items):
    start = text.find(f"const {constant_name} = {{")
    if start == -1:
        raise SystemExit(f"ERRO: constante {constant_name} não encontrada")

    function_marker = {
        "LEAD_TOPICS": "function getLeadTopic",
        "MANUAL_TOPICS": "function getManualTopic",
    }[constant_name]

    end = text.find(function_marker, start)
    if end == -1:
        raise SystemExit(f"ERRO: final de {constant_name} não encontrado")

    block = text[start:end]

    pt_start = block.find("  pt:")
    en_start = block.find("  en:")
    if pt_start == -1 or en_start == -1:
        raise SystemExit(f"ERRO: idiomas não encontrados em {constant_name}")

    pt_block = block[pt_start:en_start].rstrip().rstrip(",")

    replacement = (
        f"const {constant_name} = {{\n"
        f"{pt_block},\n"
        f"  en: {js_array(en_items, '    ')},\n"
        f"  es: {js_array(es_items, '    ')}\n"
        f"}}\n\n"
    )

    return text[:start] + replacement + text[end:]


template_text = TEMPLATES.read_text(encoding="utf-8")
template_text = replace_language_arrays(
    template_text,
    "LEAD_TOPICS",
    EN_LEAD,
    ES_LEAD
)
template_text = replace_language_arrays(
    template_text,
    "MANUAL_TOPICS",
    EN_MANUAL,
    ES_MANUAL
)

manual_subject_function = """
export function getManualEmailSubject({ language = 'pt', emailNumber = 1 }) {
  const lang = MANUAL_TOPICS[language] ? language : 'pt'
  return getManualTopic(lang, emailNumber)[0]
}


"""

marker = "export function getManualEmailHtml"
if "export function getManualEmailSubject" not in template_text:
    if marker not in template_text:
        raise SystemExit("ERRO: getManualEmailHtml não encontrado")
    template_text = template_text.replace(
        marker,
        manual_subject_function + marker,
        1
    )

TEMPLATES.write_text(template_text, encoding="utf-8")


design_text = DESIGN.read_text(encoding="utf-8")

international_function = r'''
function internationalParagraphs(value) {
  return String(value || '')
    .split(/\n{2,}/)
    .filter(Boolean)
    .map((paragraph) => `
      <p style="font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:1.7;color:#202124;margin:0 0 20px;">
        ${escapeHtml(paragraph).replaceAll('\n', '<br>')}
      </p>
    `)
    .join('')
}

function renderInternationalEmail({
  kind,
  lang,
  copy,
  firstName,
  headline,
  sectionTitle,
  body,
  ps,
  destination,
  button,
  unsubscribeHref,
  bookUrl,
  authorUrl
}) {
  const greeting =
    lang === 'es'
      ? `Hola${firstName ? `, ${firstName}` : ''}:`
      : `Hi${firstName ? `, ${firstName}` : ''},`

  const psLabel = lang === 'es' ? 'P. D.' : 'P.S.'

  return `
<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <title>${headline}</title>
</head>

<body style="margin:0;padding:0;background:#F4F4F4;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
    ${sectionTitle}
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#F4F4F4;">
    <tr>
      <td align="center" style="padding:24px 10px;">

        <table role="presentation" width="620" cellspacing="0" cellpadding="0"
          style="width:100%;max-width:620px;background:#FFFFFF;">

          <tr>
            <td style="padding:26px 34px 10px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#202124;">
                Gilberto de Souza
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 34px 12px;">
              <p style="font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:1.7;color:#202124;margin:0 0 22px;">
                ${greeting}
              </p>

              ${internationalParagraphs(body)}

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:10px 0 24px;">
                <tr>
                  <td style="background:#1769E0;border-radius:4px;">
                    <a href="${destination}"
                      style="display:inline-block;padding:14px 22px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;color:#FFFFFF;text-decoration:none;">
                      ${button}
                    </a>
                  </td>
                </tr>
              </table>

              <p style="font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:1.7;color:#202124;margin:0 0 4px;">
                Gilberto
              </p>

              ${
                ps
                  ? `
                  <p style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:#3C4043;margin:22px 0 0;">
                    <strong>${psLabel}</strong> ${ps}
                  </p>
                  `
                  : ''
              }
            </td>
          </tr>

          <tr>
            <td style="padding:20px 34px 25px;border-top:1px solid #E5E7EB;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="58" style="vertical-align:middle;">
                    <img src="${authorUrl}" alt="Gilberto de Souza" width="46" height="46"
                      style="display:block;width:46px;height:46px;border-radius:50%;object-fit:cover;">
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:#202124;">
                      Gilberto de Souza
                    </div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6B7280;margin-top:3px;">
                      ${copy.author}
                    </div>
                  </td>
                  <td width="70" align="right" style="vertical-align:middle;">
                    <img src="${bookUrl}" alt="${copy.bookTitle}" width="48"
                      style="display:block;width:48px;max-width:48px;height:auto;">
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:18px 34px;text-align:center;background:#F8F9FA;">
              <p style="font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;color:#747474;margin:0 0 6px;">
                ${copy.footer}
              </p>
              <p style="font-family:Arial,Helvetica,sans-serif;font-size:11px;margin:0;">
                <a href="${unsubscribeHref}" style="color:#5F6368;text-decoration:underline;">
                  ${copy.unsubscribe}
                </a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `
}

'''

export_marker = "export function renderSequenceEmail({"
if "function renderInternationalEmail" not in design_text:
    if export_marker not in design_text:
        raise SystemExit("ERRO: renderSequenceEmail não encontrado")
    design_text = design_text.replace(
        export_marker,
        international_function + export_marker,
        1
    )

topic_line = "  const body = escapeHtml(topic[2] || '')"
replacement_topic_line = """  const body = escapeHtml(topic[2] || '')
  const ps = escapeHtml(topic[3] || '')"""

if replacement_topic_line not in design_text:
    if topic_line not in design_text:
        raise SystemExit("ERRO: linha de body não encontrada")
    design_text = design_text.replace(
        topic_line,
        replacement_topic_line,
        1
    )

destination_marker = """  const destination = kind === 'customer' ? instagramUrl : buyUrl
  const button = buttonFor(kind, copy)

  return `"""

destination_replacement = """  const destination = kind === 'customer' ? instagramUrl : buyUrl
  const button = buttonFor(kind, copy)

  if (lang !== 'pt') {
    return renderInternationalEmail({
      kind,
      lang,
      copy,
      firstName,
      headline,
      sectionTitle,
      body: topic[2] || '',
      ps,
      destination,
      button,
      unsubscribeHref,
      bookUrl,
      authorUrl
    })
  }

  return `"""

if destination_replacement not in design_text:
    if destination_marker not in design_text:
        raise SystemExit("ERRO: ponto de retorno do design não encontrado")
    design_text = design_text.replace(
        destination_marker,
        destination_replacement,
        1
    )

DESIGN.write_text(design_text, encoding="utf-8")


lead_route_text = LEAD_ROUTE.read_text(encoding="utf-8")

if "getLeadEmailSubject" not in lead_route_text:
    lead_route_text = lead_route_text.replace(
        "import { d1Query, nowIso, cleanText, normalizeLanguage } from '@/src/lib/d1'",
        """import { d1Query, nowIso, cleanText, normalizeLanguage } from '@/src/lib/d1'
import { getLeadEmailSubject } from '@/src/lib/email/leadEmailTemplates'""",
        1
    )

sequence_start = lead_route_text.find("const SEQUENCES = {")
sequence_end = lead_route_text.find("\n\nfunction addDays", sequence_start)

if sequence_start == -1 or sequence_end == -1:
    raise SystemExit("ERRO: SEQUENCES da rota de lead não encontrado")

new_sequences = """const SEQUENCE_CODES = {
  pt: 'pt_lead_ebook',
  en: 'en_lead_ebook',
  es: 'es_lead_ebook'
}

function sequenceFor(language) {
  const lang = SEQUENCE_CODES[language] ? language : 'pt'

  return {
    code: SEQUENCE_CODES[lang],
    subjects: Array.from(
      { length: 15 },
      (_, index) =>
        getLeadEmailSubject({
          language: lang,
          emailNumber: index + 1
        })
    )
  }
}"""

lead_route_text = (
    lead_route_text[:sequence_start]
    + new_sequences
    + lead_route_text[sequence_end:]
)

lead_route_text = lead_route_text.replace(
    "const sequence = SEQUENCES[language] || SEQUENCES.pt",
    "const sequence = sequenceFor(language)",
    1
)

LEAD_ROUTE.write_text(lead_route_text, encoding="utf-8")


advance_text = ADVANCE_ROUTE.read_text(encoding="utf-8")

if "getManualEmailSubject" not in advance_text:
    advance_text = advance_text.replace(
        "import { d1Query, nowIso } from '@/src/lib/d1'",
        """import { d1Query, nowIso } from '@/src/lib/d1'
import { getManualEmailSubject } from '@/src/lib/email/leadEmailTemplates'""",
        1
    )

manual_start = advance_text.find("function manualSubjects(language) {")
if manual_start == -1:
    subjects_start = advance_text.find("  const subjects = {", advance_text.find("async function enqueueManual"))
    subjects_end = advance_text.find("\n\n  const now = nowIso()", subjects_start)

    if subjects_start == -1 or subjects_end == -1:
        raise SystemExit("ERRO: assuntos manuais não encontrados")

    replacement = """  const subjects = Array.from(
    { length: 15 },
    (_, index) =>
      getManualEmailSubject({
        language,
        emailNumber: index + 1
      })
  )"""

    advance_text = (
        advance_text[:subjects_start]
        + replacement
        + advance_text[subjects_end:]
    )
else:
    raise SystemExit(
        "ERRO: estrutura inesperada em advance-sequences. "
        "O arquivo parece ter sido alterado."
    )

ADVANCE_ROUTE.write_text(advance_text, encoding="utf-8")


for path in FILES:
    text = path.read_text(encoding="utf-8")

    if "\x00" in text:
        raise SystemExit(f"ERRO: caractere inválido encontrado em {path}")

print()
print("Sistema internacional aplicado.")
print("Arquivos alterados:")
for path in FILES:
    print(f"- {path.relative_to(ROOT)}")

print()
print("Português preservado.")
print("Inglês e espanhol adaptados para narrativa pessoal.")
print("Filas passaram a usar os assuntos diretamente dos templates.")
