export type Service = {
  slug: string;
  /** Page heading. */
  name: string;
  /** Shorter name for the page title, where search engines cut off long ones. */
  titleName?: string;
  /** One line for cards and under the heading. */
  short: string;
  /** Meta description, under 160 characters. */
  meta: string;
  what: { heading: string; text: string };
  when: string;
  visit: string;
  options: { heading: string; text: string };
  faq: { q: string; a: string }[];
  /** Slugs of related services. */
  related: string[];
};

/**
 * All service pages are made from this list. Each one, questions included,
 * stays between 200 and 350 words: run `npm run check:content` after editing.
 */
export const services: Service[] = [
  {
    slug: "hernia-surgery",
    name: "Hernia Surgery",
    short: "A bulge where tissue pushes through a weak spot in the tummy wall, repaired with keyhole or open surgery.",
    meta: "What a hernia is, when to see a surgeon, and how laparoscopic IPOM, TEP and TAP repair work. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What is a hernia?",
      text: "A hernia happens when tissue from inside the tummy, often fat or bowel, pushes through a weak spot in the muscle wall. It may show as a bulge in the groin, near the belly button or along an old surgery scar. The bulge may grow when you stand and shrink when you lie down.",
    },
    when: "See a surgeon if you notice a bulge that comes and goes, or a dragging feeling when you lift, cough or stand for long. Go to a hospital at once if the bulge turns hard, very painful or red, will not go back in, or comes with vomiting.",
    visit: "The doctor asks about your symptoms, work and health, then examines the area while you stand and lie down. You may need a scan to show the size and type of hernia. You will then talk about whether to repair it, when, and which method suits you.",
    options: {
      heading: "How keyhole repair works",
      text: "The surgeon makes a few small cuts and works with a camera and thin tools. A mesh usually supports the weak spot. In IPOM, the mesh sits inside the tummy wall. In TEP and TAP, it sits behind the muscle. TEP stays outside the tummy lining, while TAP goes through it. Open repair suits some people better.",
    },
    faq: [
      { q: "Will a hernia go away on its own?", a: "In adults, a hernia does not heal by itself. Some small ones can be watched for a time." },
      { q: "Is mesh always used?", a: "Mesh is used in most adult repairs. Your surgeon will explain the choice in your case." },
      { q: "When can I go back to work?", a: "It depends on your job and your recovery. You will get advice on walking and lifting." },
      { q: "What should I bring?", a: "Bring scans, reports and a list of your medicines." },
    ],
    related: ["robotic-and-keyhole-surgery", "gallbladder-surgery", "surgery-with-diabetes-high-blood-pressure-or-pregnancy", "emergency-general-surgery"],
  },
  {
    slug: "gallbladder-surgery",
    name: "Gallbladder Stones and Gallbladder Surgery",
    titleName: "Gallbladder Surgery",
    short: "Stones that can cause pain after meals, and keyhole surgery to remove the gallbladder when it is needed.",
    meta: "What gallbladder stones are, the signs to watch for, and how keyhole gallbladder surgery works. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What are gallbladder stones?",
      text: "The gallbladder is a small bag under the liver. It stores bile, a fluid that helps you digest fat. Stones can form when bile becomes out of balance. Many people have stones and never feel them at all. Trouble starts when a stone blocks the flow of bile and causes pain, swelling or infection.",
    },
    when: "See a surgeon if you have pain in the upper right or middle of the tummy, often after a meal, or if a scan shows stones. Go to a hospital at once for fever, yellow eyes or skin, constant vomiting, or pain that does not settle.",
    visit: "The doctor asks when the pain comes, how long it lasts and what brings it on. Your tummy is examined. An ultrasound scan and blood tests are common next steps. You will then discuss whether the stones can be watched or whether removing the gallbladder makes sense for you.",
    options: {
      heading: "How keyhole gallbladder surgery works",
      text: "The usual operation removes the whole gallbladder, not just the stones. The surgeon works through a few small cuts, using a camera and fine tools. Bile then flows straight from the liver to the bowel. Sometimes the surgeon needs to change to open surgery during the operation to keep the patient safe.",
    },
    faq: [
      { q: "Can medicine dissolve the stones?", a: "Medicine helps only a few types of stone, and stones can return. Ask which type you may have." },
      { q: "Can I live without a gallbladder?", a: "Yes. The liver still makes bile. Some people notice loose stools for a while." },
      { q: "Do stones without pain need surgery?", a: "Often they can be watched. Your surgeon will look at your own risks." },
      { q: "Will my diet change?", a: "You may start with light, low-fat meals and return to normal food slowly." },
    ],
    related: ["liver-pancreas-bile-duct", "robotic-and-keyhole-surgery", "gastrointestinal-surgery", "emergency-general-surgery"],
  },
  {
    slug: "appendix-surgery",
    name: "Appendicitis and Appendix Surgery",
    titleName: "Appendix Surgery",
    short: "Tummy pain that often moves to the lower right side, and surgery to remove an infected appendix.",
    meta: "Signs of appendicitis, when to get urgent help, and how open and keyhole appendix surgery work. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What is appendicitis?",
      text: "The appendix is a small, finger-shaped pouch joined to the large bowel. Appendicitis means it has become swollen and infected, often after a blockage. Pain may begin near the belly button and then move to the lower right side. If it is not treated, the appendix can burst and spread infection.",
    },
    when: "Appendicitis can get worse within hours. Go to a hospital at once if you have tummy pain that is getting stronger, above all with fever, vomiting or pain when you move. Do not wait for a clinic appointment. See a surgeon in clinic for milder pain that keeps coming back.",
    visit: "The doctor asks where the pain began, whether it moved, and about fever, appetite and bowel habits. Your tummy is examined gently. Blood and urine tests and an ultrasound or CT scan can help confirm the cause, because other problems can feel the same. The results guide what happens next.",
    options: {
      heading: "How appendix surgery works",
      text: "The appendix can be removed through one cut in the lower tummy or by keyhole surgery. In keyhole surgery, the surgeon uses a camera and thin tools through small cuts, and can also look at nearby organs. Some early cases may be treated with antibiotics first. Your surgeon will explain what fits your case.",
    },
    faq: [
      { q: "Do I need my appendix?", a: "Most people live normally without it." },
      { q: "Can antibiotics treat appendicitis?", a: "They can help in some early cases, but the problem may return. A surgeon must decide after tests." },
      { q: "Should I take a painkiller and wait?", a: "Do not delay care for strong or growing pain. Go to a hospital." },
      { q: "How long is recovery?", a: "It varies. A burst appendix usually needs a longer hospital stay and more antibiotics." },
    ],
    related: ["emergency-general-surgery", "robotic-and-keyhole-surgery", "paediatric-surgery", "gastrointestinal-surgery"],
  },
  {
    slug: "piles-fissure-fistula",
    name: "Piles, Fissure and Fistula Treatment",
    titleName: "Piles and Fistula Treatment",
    short: "Pain, bleeding or lumps around the back passage, treated with medicine, laser or surgery.",
    meta: "How piles (haemorrhoids), fissure and fistula differ, when to see a surgeon, and where laser treatment fits. Sparrow Clinic, Hyderabad.",
    what: {
      heading: "How do these problems differ?",
      text: "Piles, also called haemorrhoids, are swollen blood vessels in or around the back passage. A fissure is a small tear in its lining, which often hurts when you pass stool. A fistula is a small tunnel between the bowel and the skin nearby, usually left behind by an infection. Each needs different care.",
    },
    when: "See a doctor if you have bleeding, a lump, pain, itching or discharge near the back passage. These problems are common, and doctors see them often. Always have bleeding checked, because it can have other causes. Get urgent care for heavy bleeding, or for severe pain and swelling with fever.",
    visit: "The doctor asks about bleeding, pain and bowel habits. With your consent, the area is examined in private, and you can ask for someone to be with you. You may need a short look inside with a small scope, or a scan for a fistula. Simple steps often come first.",
    options: {
      heading: "Where laser treatment fits",
      text: "Many piles and fissures improve with more fibre, more water and medicine. If not, there are clinic procedures and operations. In laser treatment, the surgeon uses heat from a thin fibre to shrink piles or close a fistula tunnel. It does not suit every case. Your surgeon will compare it with other options.",
    },
    faq: [
      { q: "Do all piles need surgery?", a: "No. Many settle with changes in diet, better toilet habits and medicine." },
      { q: "Can they come back after treatment?", a: "Yes, they can. Avoiding constipation and straining helps lower the chance." },
      { q: "Does a fistula heal with medicine?", a: "Most need a procedure, because the tunnel tends to stay open." },
      { q: "Is laser right for me?", a: "That depends on the type and stage. An examination is needed first." },
    ],
    related: ["gastrointestinal-surgery", "cancer-surgery", "varicose-veins-laser-treatment", "surgery-with-diabetes-high-blood-pressure-or-pregnancy"],
  },
  {
    slug: "varicose-veins-laser-treatment",
    name: "Varicose Veins Laser Treatment",
    titleName: "Varicose Veins Treatment",
    short: "Swollen, twisted leg veins that can ache or feel heavy, and laser treatment to close the faulty vein.",
    meta: "What varicose veins are, when to see a surgeon, and how laser treatment closes a faulty vein. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What are varicose veins?",
      text: "Veins carry blood back to the heart. Small valves inside them stop blood from flowing backwards. When the valves in the leg become weak, blood pools and the veins swell and twist. You may see blue or purple cords under the skin. Legs may ache, feel heavy, itch or swell by evening.",
    },
    when: "See a surgeon if your legs ache or swell often, if the skin near the ankle turns dark or itchy, or if a sore will not heal. Get urgent care if one leg suddenly becomes swollen and painful, if you are short of breath, or if a vein bleeds heavily.",
    visit: "The doctor looks at your legs while you stand and asks about your work, past clots and family history. A Doppler ultrasound is commonly used to see how blood moves and which valves leak. The results show whether treatment would help, and which vein is causing the problem.",
    options: {
      heading: "How laser treatment works",
      text: "The surgeon guides a thin laser fibre into the faulty vein, using ultrasound to see the way. Heat closes the vein, and blood finds its way through healthy veins instead. This is done through a tiny cut or needle point. Compression stockings, injections or surgery may be better options for some people.",
    },
    faq: [
      { q: "Are varicose veins only about looks?", a: "Not always. They can cause aching, skin changes and sores in some people." },
      { q: "Do stockings cure them?", a: "Stockings can ease symptoms, but do not repair the valves. Check with a doctor before using them." },
      { q: "Can new veins appear later?", a: "Yes. Treatment closes the faulty vein, but others can weaken over time." },
      { q: "Will I be able to walk afterwards?", a: "Walking is usually encouraged soon after. Follow the advice you are given." },
    ],
    related: ["diabetic-foot-wound-care", "piles-fissure-fistula", "surgery-with-diabetes-high-blood-pressure-or-pregnancy", "robotic-and-keyhole-surgery"],
  },
  {
    slug: "circumcision",
    name: "Circumcision, Including Laser",
    titleName: "Circumcision",
    short: "Removal of the foreskin for medical, religious or personal reasons, using laser or standard methods.",
    meta: "Why circumcision is done, what the consultation covers, and how laser and standard methods compare. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What is circumcision?",
      text: "Circumcision is an operation to remove the foreskin, the fold of skin that covers the tip of the penis. Some families choose it for religious or cultural reasons. Others need it for a medical reason, such as a foreskin that is too tight to pull back or infections that keep coming back.",
    },
    when: "See a surgeon if the foreskin is tight and causes pain, splits, swells when passing urine, or gets infected often. A tight foreskin is normal in many young boys. Go to a hospital at once if a pulled-back foreskin gets stuck and the tip swells, or if urine will not pass.",
    visit: "The doctor asks why you are thinking about circumcision, and about bleeding problems, allergies and medicines. The area is examined in private. A child is examined with a parent present. You will talk about the method, the type of anaesthetic, care at home, and whether creams or waiting could work instead.",
    options: {
      heading: "How the methods compare",
      text: "In the standard method, the surgeon removes the skin with a blade and closes the edges with stitches that dissolve. In the laser method, a focused beam cuts the skin and seals small blood vessels. Staplers and ring devices are also used. Every method has risks, such as bleeding and infection, and needs aftercare.",
    },
    faq: [
      { q: "What is the right age?", a: "There is no single right age. It depends on the reason and on health." },
      { q: "Will it hurt afterwards?", a: "Some soreness and swelling are expected. The doctor will advise on pain relief." },
      { q: "How do I care for the wound?", a: "Keep it clean and dry, wear loose clothes and follow the instructions given." },
      { q: "When should I call the doctor?", a: "Call for bleeding that does not stop, fever, spreading redness or trouble passing urine." },
    ],
    related: ["paediatric-surgery", "hernia-surgery", "surgery-with-diabetes-high-blood-pressure-or-pregnancy", "emergency-general-surgery"],
  },
  {
    slug: "liver-pancreas-bile-duct",
    name: "Liver, Pancreas and Bile Duct (HPB) Surgery",
    titleName: "Liver and Pancreas Surgery",
    short: "Care for stones, growths and blockages in the liver, pancreas and bile ducts, which can cause jaundice.",
    meta: "What HPB conditions are, warning signs such as jaundice, and how liver, pancreas and bile duct surgery is planned. Sparrow Clinic, Hyderabad.",
    what: {
      heading: "What does HPB mean?",
      text: "HPB stands for hepato-pancreato-biliary. It covers the liver, the pancreas, the gallbladder and the bile ducts that join them. Problems here include stones in the bile duct, cysts, swelling of the pancreas, blocked ducts and growths. Some growths are harmless and others are cancers, so a clear diagnosis comes first.",
    },
    when: "See a doctor if you have yellow eyes or skin, dark urine, pale stools, weight loss you cannot explain, or upper tummy pain that spreads to the back. See a surgeon if a scan shows a lump, cyst or blocked duct. Jaundice with fever, or severe pain, needs a hospital at once.",
    visit: "The doctor goes through your symptoms, past illnesses and any scans. Blood tests show how the liver is working. A CT or MRI scan can map the organs and ducts. Care often involves other specialists too. You will discuss what the findings mean, and whether you need medicine, a scope procedure or surgery.",
    options: {
      heading: "How keyhole and robotic methods are used",
      text: "Some HPB operations can be done through small cuts with a camera. In robotic surgery, the surgeon controls fine tools from a console. These methods may suit selected patients. Large or complex operations are often safer as open surgery. The choice depends on where the problem is, your health and the hospital's facilities.",
    },
    faq: [
      { q: "Does every liver cyst need surgery?", a: "No. Many simple cysts need no treatment. Scans help decide." },
      { q: "What causes jaundice?", a: "Causes include hepatitis, stones and blocked ducts. Tests are needed to find the reason." },
      { q: "Can the liver grow back?", a: "A healthy liver can regrow after part of it is removed. A damaged liver may not." },
      { q: "Which reports should I bring?", a: "Bring scan films or discs, blood tests and discharge papers." },
    ],
    related: ["gallbladder-surgery", "cancer-surgery", "gastrointestinal-surgery", "robotic-and-keyhole-surgery"],
  },
  {
    slug: "gastrointestinal-surgery",
    name: "Gastro and Gastrointestinal Surgery",
    titleName: "Gastro Surgery",
    short: "Surgery for problems of the food pipe, stomach and bowel, such as blockages, ulcers and growths.",
    meta: "Which stomach and bowel problems may need surgery, the tests involved, and how keyhole methods work. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What is gastrointestinal surgery?",
      text: "The gastrointestinal tract is the long path food takes, from the food pipe through the stomach and bowel. Surgery here treats problems that medicine or a scope cannot settle. Examples are severe acid reflux, ulcers that bleed or burst, a blocked bowel, some kinds of bowel swelling, and growths.",
    },
    when: "See a doctor for trouble swallowing, tummy pain that keeps returning, blood in the stool, a lasting change in bowel habits, or weight loss without trying. Go to a hospital at once if you vomit blood, pass black stools, or have a swollen tummy and cannot pass stool or gas.",
    visit: "The doctor asks about eating, pain, bowel habits, medicines and family history, then examines your tummy. You may need blood tests, a scan or an endoscopy, which is a look inside with a thin camera. Many people turn out not to need surgery and are guided to the right treatment.",
    options: {
      heading: "How minimally invasive surgery works",
      text: "Many stomach and bowel operations can be done by keyhole surgery. The surgeon uses a camera and thin tools through small cuts to repair, remove or join parts of the gut. Robotic tools may be used in some cases. Open surgery may be needed in an emergency, or after several earlier operations.",
    },
    faq: [
      { q: "Does acid reflux need surgery?", a: "Usually not. Most people manage it with medicine and changes in habits." },
      { q: "What is an endoscopy?", a: "It is a test that uses a thin camera to look inside the food pipe, stomach or bowel." },
      { q: "Will I need a stoma bag?", a: "Most operations do not need one. If it is possible, your surgeon will discuss it beforehand." },
      { q: "Should I fast before my visit?", a: "Not for a consultation, unless you are told to." },
    ],
    related: ["liver-pancreas-bile-duct", "appendix-surgery", "piles-fissure-fistula", "cancer-surgery"],
  },
  {
    slug: "breast-surgery",
    name: "Breast Surgery",
    short: "Checks for breast lumps and infections, and surgery when tests show it is needed.",
    meta: "When to have a breast lump checked, which tests are used, and what breast surgery can involve. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What does breast surgery treat?",
      text: "Breast surgery covers lumps, cysts, infections, discharge from the nipple and breast cancer. Most breast lumps are not cancer. Some are fluid-filled cysts and others are firm, harmless growths. Still, the only way to know is to have the lump checked. Men can have breast problems too, including cancer.",
    },
    when: "See a doctor soon if you find a new lump in the breast or armpit, a change in shape or skin, a nipple that turns inward, or bloody discharge. Do not wait for pain, as many serious lumps do not hurt. A hot, red, painful breast with fever needs prompt care.",
    visit: "The doctor asks when you noticed the change and about your family history. With your consent, both breasts and armpits are examined in private, and you can have someone with you. An ultrasound, a mammogram or a needle test may follow. Together, these show whether you need treatment or only follow-up.",
    options: {
      heading: "How surgery is kept as small as possible",
      text: "Some problems need no operation. A cyst may be drained with a needle, and a small lump may be removed through a small cut. For cancer, some patients can keep the breast, while others need it removed. Treatment is usually planned with cancer specialists. Your surgeon will explain the options and their effects.",
    },
    faq: [
      { q: "Is every lump cancer?", a: "No. Most are not, but every new lump should be checked." },
      { q: "Is breast pain a sign of cancer?", a: "Pain alone is often linked to hormones. See a doctor if it stays in one place." },
      { q: "Does a needle test spread cancer?", a: "Needle tests are a standard step, and are not known to make cancer outcomes worse." },
      { q: "Can I bring a family member?", a: "Yes. Many patients find it helpful." },
    ],
    related: ["cancer-surgery", "surgery-with-diabetes-high-blood-pressure-or-pregnancy", "laparoscopic-hysterectomy", "robotic-and-keyhole-surgery"],
  },
  {
    slug: "paediatric-surgery",
    name: "Paediatric Surgery",
    short: "Care for babies and children who may need an operation, for problems such as a hernia.",
    meta: "Common reasons children need a surgeon, what happens at the visit, and how surgery is planned for a child. Sparrow Clinic, Hyderabad.",
    what: {
      heading: "What is paediatric surgery?",
      text: "Paediatric surgery is surgery for babies, children and teenagers. Common reasons include hernias, a testicle that has not come down, a tight foreskin, appendicitis, and lumps or cysts. Children are not small adults. Their bodies heal, react to medicine and handle anaesthetic in their own way, so planning is different.",
    },
    when: "See a doctor if your child has a bulge in the groin or tummy, an empty scrotum, pain when passing urine, or a lump that stays. Go to a hospital at once for green vomit, a hard painful bulge, sudden pain in a testicle, strong tummy pain, or a baby who will not feed.",
    visit: "A parent or guardian stays throughout. The doctor asks about birth, growth, vaccines, allergies and past illness, then examines your child gently. An ultrasound may be needed. You will talk about whether to treat now or wait, because some childhood problems settle with age. Some children are referred to a children's hospital.",
    options: {
      heading: "How small-cut surgery works for children",
      text: "Keyhole surgery can be used for some children, with smaller tools and a small camera. For many simple operations, one short cut works just as well. The choice depends on the child's age, weight and condition. A trained anaesthetist looks after your child during the operation. You will be told how to prepare.",
    },
    faq: [
      { q: "Can my child's hernia wait?", a: "Groin hernias usually need early repair. Many belly button hernias in babies close with time." },
      { q: "Can I stay with my child?", a: "Parents stay for the consultation. Ask the hospital about its rules on the day of surgery." },
      { q: "What should I tell my child?", a: "Use simple, honest words, and bring a favourite toy." },
      { q: "When can they return to school?", a: "It depends on the operation. The surgeon will advise you." },
    ],
    related: ["circumcision", "hernia-surgery", "appendix-surgery", "emergency-general-surgery"],
  },
  {
    slug: "cancer-surgery",
    name: "Cancer Surgery",
    short: "Surgery to find out what a growth is or to remove it, often planned along with other cancer treatment.",
    meta: "How surgery is used to diagnose and treat cancer, what to ask at a consultation, and where keyhole methods fit. Sparrow Clinic, Hyderabad.",
    what: {
      heading: "What is cancer surgery?",
      text: "Cancer surgery removes a tumour, or takes a sample to find out what it is. Surgery may be the main treatment, or one part of a plan that includes medicine or radiation. Sometimes it eases a symptom, such as a blockage. The plan depends on the type of cancer, its stage and your health.",
    },
    when: "See a doctor about a new lump, bleeding you cannot explain, weight loss without trying, trouble swallowing, or a change in bowel habits that lasts. These signs often have other causes, but they need checking. See a surgeon if a scan or biopsy suggests cancer, or if you would like another opinion.",
    visit: "The doctor goes through your reports and scans and examines you. More tests may be needed to learn the type and stage. You will talk about the aim of surgery, the risks, and what recovery may be like. Cancer care is shared, so other specialists are often part of the decision.",
    options: {
      heading: "Where keyhole and robotic methods fit",
      text: "For some cancers, the surgeon can operate through small cuts with a camera or robotic tools. The aim is the same as in open surgery: to remove the tumour with a margin of healthy tissue. Open surgery is still the better choice for many tumours. Size, place and stage guide the decision.",
    },
    faq: [
      { q: "Does a biopsy spread cancer?", a: "This is very rare with standard methods. A biopsy is often needed to plan treatment." },
      { q: "Will I need chemotherapy too?", a: "Some people do. It depends on the type and stage." },
      { q: "Can I ask for a second opinion?", a: "Yes. It is your right, and it can help you decide." },
      { q: "What should I bring?", a: "Bring biopsy reports, scans, blood tests and a list of medicines." },
    ],
    related: ["liver-pancreas-bile-duct", "breast-surgery", "gastrointestinal-surgery", "robotic-and-keyhole-surgery"],
  },
  {
    slug: "laparoscopic-hysterectomy",
    name: "Laparoscopic Hysterectomy",
    short: "Removal of the womb through small cuts, for problems such as fibroids or heavy bleeding.",
    meta: "Why a hysterectomy may be advised, what else can be tried first, and how the keyhole operation works. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What is a hysterectomy?",
      text: "A hysterectomy is an operation to remove the womb, also called the uterus. The cervix, tubes or ovaries may be removed at the same time, but not always. Reasons include fibroids, very heavy bleeding, a womb that has slipped down, and cancer. After it, periods stop and pregnancy is no longer possible.",
    },
    when: "See a doctor for heavy or long periods, bleeding between periods, pelvic pain, or a feeling of something coming down. Any bleeding after menopause should be checked soon. Get urgent care if you soak a pad every hour, feel faint, or have severe pain, or if you bleed and may be pregnant.",
    visit: "The doctor asks about your periods, pregnancies, past surgery and plans for children. An examination, an ultrasound and blood tests are common. A gynaecologist's opinion is often part of the decision. You will discuss other choices first, such as medicine, a hormone device or a smaller procedure, and what each one means for you.",
    options: {
      heading: "How the keyhole operation works",
      text: "The surgeon makes a few small cuts in the tummy and uses a camera and fine tools to free the womb. It is usually removed through the vagina. Some patients are better suited to surgery through the vagina only, or to open surgery. The size of the womb and past operations matter.",
    },
    faq: [
      { q: "Will I go through menopause?", a: "If both ovaries are removed, yes. If they stay, menopause may come naturally, sometimes a little earlier." },
      { q: "Do fibroids always need this operation?", a: "No. Many fibroids need no treatment, and there are other options." },
      { q: "How long is recovery?", a: "It often takes some weeks. Avoid heavy lifting until you are told it is fine." },
      { q: "Can it be reversed?", a: "No. Take time to ask questions before you decide." },
    ],
    related: ["robotic-and-keyhole-surgery", "breast-surgery", "cancer-surgery", "surgery-with-diabetes-high-blood-pressure-or-pregnancy"],
  },
  {
    slug: "diabetic-foot-wound-care",
    name: "Diabetic Foot and Wound Care",
    short: "Care for foot sores, infections and wounds that are slow to heal, especially in people with diabetes.",
    meta: "Why diabetes harms the feet, which signs need quick care, and how foot sores and wounds are treated. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "Why does diabetes affect the feet?",
      text: "Over time, high blood sugar can harm the nerves and blood vessels of the feet. You may not feel a cut, blister or burn. Poor blood flow also slows healing. A small sore can then become a deep wound or infection. Other wounds can heal slowly too, such as pressure sores and leg ulcers.",
    },
    when: "If you have diabetes, show any foot sore, blister or colour change to a doctor quickly, even if it does not hurt. Go to a hospital at once if the foot is hot, swollen or smells bad, if skin turns black, or if you have fever or feel very unwell.",
    visit: "The doctor looks at the wound, checks feeling and pulses in your feet, and asks about your sugar control and shoes. Blood tests, an X-ray or a blood flow scan may be needed. You will learn how to dress the wound and take weight off it. Your diabetes doctor may also be involved.",
    options: {
      heading: "How wounds are treated",
      text: "Care often starts with cleaning the wound, removing dead tissue, good dressings and less pressure on the foot. Infection may need antibiotics. If blood flow is poor, a specialist may open the vessel through a small needle point. Some infections need surgery to save healthy tissue. The aim is to treat problems early.",
    },
    faq: [
      { q: "How often should I check my feet?", a: "Check every day, including the soles and between the toes. Use a mirror or ask for help." },
      { q: "Can I walk barefoot at home?", a: "It is better to wear soft, well-fitting footwear, even indoors." },
      { q: "Can I cut corns myself?", a: "No. Cutting can cause a wound. Ask a doctor." },
      { q: "Does sugar control help healing?", a: "Yes. Steady blood sugar helps the body heal and fight infection." },
    ],
    related: ["surgery-with-diabetes-high-blood-pressure-or-pregnancy", "varicose-veins-laser-treatment", "emergency-general-surgery", "hernia-surgery"],
  },
  {
    slug: "surgery-with-diabetes-high-blood-pressure-or-pregnancy",
    name: "Surgery with Diabetes, High Blood Pressure or Pregnancy",
    titleName: "Surgery with Diabetes",
    short: "Extra checks and planning before surgery if you have diabetes, high blood pressure or are pregnant.",
    meta: "How surgery is planned for people with diabetes, high blood pressure or a pregnancy, and what to tell the doctor. Sparrow Clinic, Hyderabad.",
    what: {
      heading: "Why is extra planning needed?",
      text: "Diabetes can slow healing and raise the chance of infection. High blood pressure can strain the heart during an operation. In pregnancy, the care of both mother and baby must be considered. None of these always rules out surgery. They mean that the timing, tests, medicines and anaesthetic need more thought.",
    },
    when: "See a surgeon early if you have one of these conditions and have been told you may need an operation. Early planning gives time to improve sugar or blood pressure. If you are pregnant and have strong tummy pain, bleeding, fever or fainting, go to a hospital at once.",
    visit: "Bring your medicine list and recent readings. The doctor asks about your condition, past operations and allergies. You may need blood tests and a heart tracing. Your physician, obstetrician and an anaesthetist may help plan your care. You will be told which medicines to take, change or pause. Never stop them on your own.",
    options: {
      heading: "How keyhole surgery is considered",
      text: "Keyhole surgery uses small cuts, which can mean smaller wounds to heal. But gas is used to lift the tummy wall, and this can affect the heart and breathing. The team weighs this for each person. In pregnancy, surgery that can wait is usually delayed. Surgery that cannot wait is planned with an obstetrician.",
    },
    faq: [
      { q: "Can I have surgery if my sugar is high?", a: "Planned surgery may be delayed until it is better controlled. Urgent surgery may go ahead with close care." },
      { q: "Should I take my tablets that morning?", a: "Ask your doctor. Some are taken and others are paused." },
      { q: "Is surgery possible in pregnancy?", a: "Yes, when it is needed. The risks are discussed with you first." },
      { q: "Will I heal more slowly?", a: "You may, above all with high blood sugar." },
    ],
    related: ["diabetic-foot-wound-care", "hernia-surgery", "gallbladder-surgery", "emergency-general-surgery"],
  },
  {
    slug: "emergency-general-surgery",
    name: "Emergency General Surgery",
    short: "Sudden problems, such as severe tummy pain or a trapped hernia, that need a hospital at once.",
    meta: "Signs that need a hospital at once, what emergency surgery treats, and how follow-up care works. Sparrow Clinic, Lakdikapul, Hyderabad.",
    what: {
      heading: "What is emergency general surgery?",
      text: "Emergency general surgery treats sudden problems that cannot wait for a planned date. Examples are a burst appendix, a trapped hernia, a blocked bowel, a hole in the stomach or bowel, a severe gallbladder infection, deep abscesses and some injuries. It is done in a hospital with an operating theatre, not at a clinic visit.",
    },
    when: "Do not book an appointment for an emergency. Go to the nearest hospital for severe or growing tummy pain, vomiting blood, black stools, a hard painful bulge, heavy bleeding, a serious injury, or fever with a swollen, painful area. See a surgeon in clinic for follow-up, or for milder problems that keep returning.",
    visit: "In a hospital, the team first checks breathing, pulse and blood pressure, then gives fluids and pain relief. Blood tests and scans help find the cause. A later clinic visit is calmer. Bring your discharge papers. The doctor checks the wound, goes over what was done, and talks about any further treatment.",
    options: {
      heading: "When keyhole surgery is possible",
      text: "Some emergencies, such as appendicitis, can often be treated through small cuts with a camera. Open surgery may be quicker and safer when a patient is very unwell, when infection has spread, or when there is heavy bleeding. The surgeon on duty makes this choice, and may change the plan during the operation.",
    },
    faq: [
      { q: "Should I eat or drink on the way?", a: "It is best not to, in case you need an operation. Tell staff when you last ate." },
      { q: "What should I carry?", a: "Take your medicine list, reports and identity card, but do not lose time looking for them." },
      { q: "Can I use WhatsApp in an emergency?", a: "No. Messages may not be seen in time. Go to a hospital." },
      { q: "Who decides on surgery?", a: "The surgeon explains it, and you or your family give consent whenever possible." },
    ],
    related: ["appendix-surgery", "hernia-surgery", "gallbladder-surgery", "gastrointestinal-surgery"],
  },
  {
    slug: "robotic-and-keyhole-surgery",
    name: "Robotic and Keyhole Surgery",
    short: "Operations done through small cuts with a camera and fine tools, in place of one large cut.",
    meta: "How laparoscopic (keyhole) and robotic surgery work, how they differ from open surgery, and who they may suit. Sparrow Clinic, Hyderabad.",
    what: {
      heading: "What is minimally invasive surgery?",
      text: "Minimally invasive surgery means operating through small cuts in place of one long cut. Laparoscopic surgery, also called keyhole surgery, uses a thin camera and long tools held by the surgeon. In robotic surgery, the surgeon sits at a console and moves the tools. The robot does not act by itself.",
    },
    when: "You might ask about these methods if you have been told you need an operation for a hernia, gallstones, the appendix, the womb, or a stomach, bowel or liver problem. Not every problem needs surgery. A surgeon can explain whether you need an operation at all, and which methods are possible.",
    visit: "The doctor looks at your symptoms, reports, past operations and general health. Scars from earlier surgery, heart or lung problems and pregnancy can affect the choice. You will discuss how each method would work in your case, its risks, the hospital where it can be done, and what recovery usually involves.",
    options: {
      heading: "How the operation is done",
      text: "Under anaesthetic, gas gently lifts the tummy wall to make space. The camera sends a clear picture to a screen. Robotic tools can bend and turn in tight spaces. Smaller cuts often mean less wound pain and an earlier return to activity, but results differ. The surgeon may change to open surgery if needed.",
    },
    faq: [
      { q: "Does the robot operate on its own?", a: "No. The surgeon controls every movement." },
      { q: "Is robotic surgery always the better choice?", a: "No. For many operations, keyhole or open surgery works well. It depends on the case." },
      { q: "Will I have scars?", a: "Yes, but they are usually small. Scars fade at different speeds." },
      { q: "Are there risks?", a: "Yes. All surgery carries risks, such as bleeding, infection and injury to nearby organs. Ask about yours." },
    ],
    related: ["hernia-surgery", "gallbladder-surgery", "liver-pancreas-bile-duct", "laparoscopic-hysterectomy"],
  },
];

export const disclaimer =
  "This page is general information, not a diagnosis or medical advice. Please book a consultation to discuss your case.";

export function getService(slug: string): Service {
  const service = services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
