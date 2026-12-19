const records = [];
function add(group, name, url, ta = "", type = "help", tags = "") {
  records.push({
    id: records.length,
    group,
    name,
    url: "https://" + url,
    ta,
    type,
    tags,
  });
}
const catalogue = `
#Certificates & identity
Birth and death certificates|crstn.org/|பிறப்பு இறப்பு சான்றிதழ்|record|birth certificate death certificate download
e-Sevai certificates|www.tnesevai.tn.gov.in/citizen/|இ சேவை சான்றிதழ்கள்|apply|income community nativity caste legal heir esevai
Verify a certificate|tnedistrict.tn.gov.in/eda/VerifyCerti.xhtml|சான்றிதழ் சரிபார்ப்பு|record
e-Sevai services and fees|tnesevai.tn.gov.in/Pages/EsevaiServiceList.aspx|சேவைக் கட்டணங்கள்
Find e-Sevai centres|www.tngis.tn.gov.in/apps/esevai-dashboard/|இ சேவை மையங்கள்
Gazette and name changes|www.stationeryprinting.tn.gov.in/servicetopublic.html|பெயர் மாற்றம்|apply
Aadhaar services|myaadhaar.uidai.gov.in/|ஆதார்|record|address change
DigiLocker|www.digilocker.gov.in/|டிஜிலாக்கர்|record
Passport Seva|www.passportindia.gov.in/|கடவுச்சீட்டு|book
Voter registration|voters.eci.gov.in/|வாக்காளர் அட்டை|apply
Chief Electoral Officer|elections.tn.gov.in/
State Election Commission|tnsec.tn.gov.in/
#Bills & utilities
Pay electricity bill|www.tnebnet.org/qwp/qpay|மின் கட்டணம்|pay|tneb eb bill power current tangedco tnpdcl
Electricity connections · TNPDCL|www.tnpdcl.org/en/tnpdcl/|மின் இணைப்பு|apply
Electricity complaints|www.tnpdcl.org/en/tnpdcl/consumer-info/consumer-guidance/forms/grievence/|மின்சார புகார்|report
Municipal property tax · Urban ePay|tnurbanepay.tn.gov.in/LandingPage.aspx|நகராட்சி சொத்து வரி|pay|water drainage profession tax corporation house tax
Town panchayat tax|dtp.tn.gov.in/project/forms/TownPanchayatMaster/quick_pay.php|பேரூராட்சி வரி|pay|property tax
Village panchayat tax|vptax.tnrd.tn.gov.in/project/forms/VillagePanchayatMaster/quick_pay.php|ஊராட்சி வரி|pay|property house tax
Village payment receipts|vptax.tnrd.tn.gov.in/project/forms/VillagePanchayatMaster/Receipt_Bill_Details.php|வரி ரசீது|record
Water supply · TWAD|www.twadeodb.tn.gov.in/
Cooking gas refills|www.pmuy.gov.in/login.aspx|சமையல் எரிவாயு|book|lpg
#Land & housing
View Patta and Chitta|eservices.tn.gov.in/eservicesnew/home.html|பட்டா சிட்டா|record|land records FMB TSLR adangal maps
Tamil Nilam · Patta transfer|tamilnilam.tn.gov.in/citizen|பட்டா மாற்றம்|record
TNREGINET · Registration|tnreginet.gov.in/portal/|பத்திரப்பதிவு|record|encumbrance certificate EC marriage guideline value வில்லங்க சான்று
Building plan approval|onlineppa.tn.gov.in/|கட்டிட அனுமதி|apply
Real estate regulator · RERA|rera.tn.gov.in/
Housing Board|tnhb.tn.gov.in/|வீட்டு வசதி வாரியம்|apply
Urban Habitat Development Board|tnuhdb.tn.gov.in/
Land survey|tnlandsurvey.tn.gov.in/
Tamil Nadu GIS|tngis.tn.gov.in/
#Chennai services
Greater Chennai Corporation|www.chennaicorporation.gov.in/gcc/online-services/|சென்னை மாநகராட்சி|help|GCC
Chennai property tax|portal.chennaicorporation.gov.in/gcc/online-payment/property-tax/property-tax-online-payment/|சென்னை சொத்து வரி|pay|gcc house
Chennai civic complaints|erp.chennaicorporation.gov.in/pgr/|சென்னை புகார்|report|garbage roads streetlight 1913
Chennai Metro Water|cmwssb.tn.gov.in/|சென்னை குடிநீர்|pay|water bill sewerage tax
Metro Water complaints|cms-cmwssb.tn.gov.in/|குடிநீர் புகார்|report
Chennai birth and death certificates|www.chennaicorporation.gov.in/gcc/online-services/birth-death/|சென்னை பிறப்பு இறப்பு சான்றிதழ்|record
Find your zone and ward|chennaicorporation.gov.in/gcc/citizen-details/location-service/find_zone.jsp|மண்டலம்|record
Town planning|www.chennaicorporation.gov.in/gcc/online-services/town-planning/
Metropolitan Development Authority|www.cmdachennai.gov.in/
CMDA planning permission|onlineppacmda.tn.gov.in/Default.aspx|திட்ட அனுமதி|apply
MTC bus timings|mtcbus.tn.gov.in/Home/bustimingsearch|பேருந்து நேரம்|record
Chennai Metro Rail|travelplanner.chennaimetrorail.org/|மெட்ரோ ரயில்|book
Metro fares|chennaimetrorail.org/cmrl-fare-table/
Flood monitoring|chennaifloodmonitor.tn.gov.in/Master/FAQ
#Health & welfare
Ration card services|www.tnpds.gov.in/|குடும்ப அட்டை|apply|smart card tnpds ரேஷன்
Government schemes|www.tn.gov.in/scheme_search.php|அரசுத் திட்டங்கள்
CM health insurance|cmchistn.com/|மருத்துவ காப்பீடு|apply
Pregnancy registration · PICME|picme3.tn.gov.in/api/react2/|கர்ப்பப் பதிவு|apply
National Health Mission|nhm.tn.gov.in/
Social welfare|tnsocialwelfare.tn.gov.in/
Disability services|tnrights.tn.gov.in/
Adi Dravidar scholarships|tnadw.tn.gov.in/scholarships|கல்வி உதவித்தொகை|apply
Tribal welfare|www.tntribalwelfare.tn.gov.in/
Overseas Tamils|nrtamils.tn.gov.in/en/|அயலகத் தமிழர்|apply
ABHA health account|abha.abdm.gov.in/
eSanjeevani|esanjeevani.mohfw.gov.in/|மருத்துவர்|book
Blood availability|eraktkosh.mohfw.gov.in/BLDAHIMS/bloodbank/stockAvailability.cnt
#Complaints & justice
File a grievance|cmhelpline.tnega.org/portal/en/home|புகார் அளிக்க|report|cm helpline petition 1100 complaint
Tamil Nadu Police|eservices.tnpolice.gov.in/|காவல்துறை|report|FIR CSR lost document
Right to information|rtionline.tn.gov.in/index.php|தகவல் உரிமை|apply|rti
Food safety complaints|foodsafety.tn.gov.in/blogs/complaint|உணவு புகார்|report
Legal services|tamilnadu.nalsa.gov.in/
Cybercrime|cybercrime.gov.in/|இணைய மோசடி|report
Lost phone · Sanchar Saathi|www.sancharsaathi.gov.in/||report
Consumer helpline|consumerhelpline.gov.in/||report
Consumer cases|e-jagriti.gov.in/||report
National grievances|pgportal.gov.in/||report
eCourts|services.ecourts.gov.in/||record
#Travel & transport
Book bus tickets|www.tnstc.in/OTRSOnline/|பேருந்து முன்பதிவு|book|TNSTC SETC
Transport authority|tnsta.gov.in/
Driving licence|sarathi.parivahan.gov.in/|ஓட்டுநர் உரிமம்|apply|RTO license renewal
Vehicle registration|vahan.parivahan.gov.in/|வாகனப் பதிவு|apply
Traffic fines|echallan.parivahan.gov.in/|அபராதம்|pay|challan
Train tickets|www.irctc.co.in/|ரயில் முன்பதிவு|book|irctc
Train status|enquiry.indianrail.gov.in/
Rail Madad|railmadad.indianrailways.gov.in/||report
Southern Railway|sr.indianrailways.gov.in/
Weather forecasts|mausam.imd.gov.in/chennai/|வானிலை
Tamil Nadu ePass|www.tnepass.tn.gov.in/||apply
Tourism|www.tamilnadutourism.tn.gov.in/
#Education & jobs
School exam results|www.dge.tn.gov.in/results.html|தேர்வு முடிவுகள்|record
School admission · RTE|rteadmission.tnschools.gov.in/||apply
UMIS student services|umis.tn.gov.in/
Engineering admissions|www.tneaonline.org/||apply
Government college admissions|www.tngasa.in/||apply
Medical admissions|tnmedicalselection.org/||apply
Naan Mudhalvan|www.naanmudhalvan.tn.gov.in/
TNPSC recruitment|www.tnpsc.gov.in/|அரசு வேலை|apply
Teachers Recruitment Board|www.trb.tn.gov.in/||apply
Uniformed services recruitment|www.tnusrb.tn.gov.in/||apply
Medical recruitment|www.mrb.tn.gov.in/||apply
Employment exchange|tnvelaivaaippu.gov.in/Empower/|வேலைவாய்ப்பு|apply
Private jobs|www.tnprivatejobs.tn.gov.in/||apply
Workers welfare|tnuwwb.tn.gov.in/users/login
Treasury|www.karuvoolam.tn.gov.in/
EPFO|www.epfindia.gov.in/
ESIC|www.esic.gov.in/
e-Shram|www.eshram.gov.in/
Life certificates|jeevanpramaan.gov.in/
National scholarships|scholarships.gov.in/||apply
National Career Service|www.ncs.gov.in/
#Business & farming
Business licences|tnswp.com/||apply
MSME Online|msmeonline.tn.gov.in/||apply
Government tenders|tntenders.gov.in/
StartupTN|startuptn.in/
Agriculture|www.tnagrisnet.tn.gov.in/people_app/dashboard/main/en|வேளாண்மை
Horticulture|tnhorticulture.tn.gov.in/kit/public/page/about?lang=en
PM Kisan|pmkisan.gov.in/
Income tax|www.incometax.gov.in/iec/foportal/||pay
PAN card|www.incometaxindia.gov.in/en/tax-services/apply-for-pan||apply
GST|www.gst.gov.in/
Udyam registration|udyamregistration.gov.in/||apply
#Culture & recreation
Temple services|hrce.tn.gov.in/|கோவில்|book
Tamil Digital Library|www.tamildigitallibrary.in/|நூலகம்
Tamil Virtual Academy|www.tamilvu.org/library/
Sports facilities|sdatservices.tn.gov.in/||book
Forest Department|forests.tn.gov.in/
Mudumalai Tiger Reserve|mudumalaitigerreserve.tn.gov.in/||book
#Government directories
Tamil Nadu government|www.tn.gov.in/|தமிழ்நாடு அரசு
National website directory|igod.gov.in/sg/tn/categories
State departments|www.tn.gov.in/cont_dir_department_list.php
NIC websites|tn.nic.in/publication/list-of-websites/
State online services|www.tn.gov.in/services.php
Municipality locator|www.tnurbantree.tn.gov.in/list-of-municipality-websites-ulb-locator/
District collectors|www.tn.gov.in/district_collector.php
Government orders|www.tn.gov.in/godept_list.php
Application forms|www.tn.gov.in/formdept_list.php
Helplines|www.tn.gov.in/help_desk.php
Government apps|www.tn.gov.in/mobileappform.php
Holidays|www.tn.gov.in/holiday.php
Press releases|www.tn.gov.in/press_release.php
Legislative Assembly|assembly.tn.gov.in/
UMANG|web.umang.gov.in/
MyScheme|www.myscheme.gov.in/
India Post|www.indiapost.gov.in/
`;
let group;
for (const line of catalogue.trim().split("\n")) {
  if (line.startsWith("#")) group = line.slice(1);
  else add(group, ...line.split("|"));
}
const towns = "www.tnurbantree.tn.gov.in/";
const alias = {
  Coimbatore: "Kovai கோவை",
  Tiruchirappalli: "Trichy Tiruchi திருச்சி",
  Chennai: "Madras சென்னை",
  Madurai: "மதுரை",
  Thoothukudi: "Tuticorin",
  Uthagamandalam: "Ooty",
  Nilgiris: "Ooty",
  Tirunelveli: "Nellai",
  Kancheepuram: "Kanchipuram",
  Thanjavur: "Tanjore",
  Salem: "சேலம்",
};
for (const n of "Ariyalur Chengalpattu Chennai Coimbatore Cuddalore Dharmapuri Dindigul Erode Kallakurichi Kancheepuram Kanniyakumari Karur Krishnagiri Madurai Mayiladuthurai Nagapattinam Namakkal Perambalur Pudukkottai Ramanathapuram Ranipet Salem Sivaganga Tenkasi Thanjavur Theni Nilgiris Thoothukudi Tiruchirappalli Tirunelveli Tirupathur Tiruppur Tiruvallur Tiruvannamalai Tiruvarur Vellore Viluppuram Virudhunagar".split(
  " ",
))
  add("Districts", n, n.toLowerCase() + ".nic.in/", "", "help", alias[n]);
for (const n of "Chennai Avadi Coimbatore Cuddalore Dindigul Erode Hosur Kancheepuram Karaikudi Karur Kumbakonam Madurai Nagercoil Namakkal Pudukkottai Salem Sivakasi Tambaram Thanjavur Thoothukudi Tiruchirappalli Tirunelveli Tiruppur Tiruvannamalai Vellore".split(
  " ",
))
  add(
    "City corporations",
    n,
    {
      Chennai: "chennaicorporation.gov.in/",
      Coimbatore: "www.ccmc.gov.in/",
      Tiruchirappalli: "trichycorporation.gov.in/",
    }[n] || towns + n.toLowerCase().replace("pudukkottai", "pudukottai") + "/",
    "",
    "help",
    alias[n],
  );
for (const n of "Adirampattinam Ambasamudram Ambur Arakkonam Arani Aranthangi Arcot Ariyalur Aruppukottai Attur Bhavani Bodinayakanur Chengalpattu Chidambaram Chinnamanur Colachel Coonoor Cumbum Devakottai Dharapuram Dharmapuri Edanganasalai Gobichettipalayam Gudalur-Tiruppur Gudalur-CBE Gudalur-Theni Gudiyatham Idappadi Jayankondam Jolarpet Kadayanallur Kalakadu Kallakurichi Karamadai Kangeyam Karumathampatti Kanyakumari Kayalpattinam Keelakarai Kollankodu Kodaikanal Komarapalayam Koothanallur Kottakuppam Kovilpatti Krishnagiri Kulithalai Kundrathur Kuzhithurai Lalgudi Madhuranthagam Madukkarai Manamadurai Mangadu Manapparai Mannargudi Maraimalainagar Mayiladuthurai Melur Melvisharam Mettupalayam Mettur Musiri Nagapattinam Guduvancheri Narasingapuram Nelliayalam Nellikuppam Oddanchatram Padmanabhapuram Palani Palladam Pallipalayam Pallapatti Panruti Paramakudi Pattukkottai Perambalur Periyakulam Pernampattu Perundurai Pollachi Poonamallee Ponneri Pugalur Puliangudi Punjaipuliampatti Rajapalayam Ramanathapuram Rameswaram Ranipet Rasipuram Sankarankoil Sathiyamangalam Sattur Sengottai Sholingar Sirkali Sivagangai Sriperumbudur Srivilliputhur Surandai Tenkasi Theni Tharamangalam Thiruchengode Thirumuruganpoondi Thirunindravur Thirupathur Thiruthani Thiruthuraipoondi Thiruvarur Thiruvaiyaru Thiruvathipuram Thiruverkadu Thuraiyur Thuvakudi Tindivanam Tiruchendur Tirukovilur Tirumangalam Tiruvallur Thittagudi Udumalpettai Ulundurpettai Usilampatti Uthagamandalam Vadalur Valparai Vandavasi Vaniyambadi Vedaranyam Vellakovil Vikramasingapuram Villupuram Virudhachalam Virudhunagar Walajapet".split(
  " ",
))
  add("Municipalities", n, towns + n.toLowerCase() + "/", "", "help", alias[n]);
for (const n of "Avinashi Chengam Harur Kothagiri Mamallapuram Polur Ponnamaravathi Sankagiri".split(
  " ",
))
  add(
    "Municipalities",
    n,
    towns + "list-of-municipality-websites-ulb-locator/",
    "",
    "help",
    "locator",
  );

for (const [n, h] of [
  ["Agricultural Engineering Department", "aed.tn.gov.in"],
  ["Agriculture and Farmers Welfare Department", "www.tnagrisnet.tn.gov.in"],
  ["Archaeology Department", "www.tnarch.gov.in"],
  ["Art and Culture Department", "artandculture.tn.gov.in"],
  [
    "Backward Classes Most Backward Classes and Minorities Welfare Department",
    "bcmbcmw.tn.gov.in",
  ],
  ["Civil Supplies and Consumer Protection Department", "consumer.tn.gov.in"],
  ["Department of Textiles", "tntextilesschemes.tn.gov.in"],
  ["Employment and Training Department", "employmentexchange.tn.gov.in"],
  ["Environment and Climate Change Department", "www.environment.tn.gov.in"],
  ["Finance Department", "financedept.tn.gov.in"],
  ["Fisheries Department", "www.fisheries.tn.gov.in"],
  [
    "Food Safety and Drug Administration Department",
    "www.drugscontrol.tn.gov.in",
  ],
  ["Handlooms Department", "www.tnhandlooms.tn.gov.in"],
  ["Health and Family Welfare Department", "tnhealth.tn.gov.in"],
  ["Highways Department", "www.tnhighways.tn.gov.in"],
  ["Hindu Religious & Charitable Endowments Department", "hrce.tn.gov.in"],
  [
    "Horticulture and Plantation Crops Department",
    "www.tnhorticulture.tn.gov.in",
  ],
  ["Information Technology Department", "it.tn.gov.in"],
  ["Labour Department", "labour.tn.gov.in"],
  ["Law Department", "www.tn.gov.in"],
])
  if (!records.some((r) => new URL(r.url).hostname === h))
    add("Departments", n, h + "/");
const groups = [...new Set(records.map((r) => r.group))];
function search(q, list = records) {
  const terms = q
    .toLowerCase()
    .replace(/[-&]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  return list.filter((r) =>
    terms.every((t) =>
      [r.name, r.group, r.ta, r.tags, r.url]
        .join(" ")
        .toLowerCase()
        .replace(/-/g, " ")
        .includes(t),
    ),
  );
}
if (typeof module !== "undefined") module.exports = { records, groups, search };
