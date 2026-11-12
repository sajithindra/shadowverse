// Authentic statutory text, illustrations, and legal analysis scraped from official DPDPA statutory repository
export interface FullStatuteData {
  num: number;
  chapterNum: number;
  statutoryText: string;
  illustrations: string[];
  executiveSummary?: string;
  keyPrinciples?: string[];
  complianceChecklist?: string[];
  applicableRules?: string[];
}

export const FULL_STATUTE_BY_SECTION: Record<number, FullStatuteData> = {
  "1": {
    "num": 1,
    "chapterNum": 1,
    "statutoryText": "1) This Act may be called the Digital Personal Data Protection Act, 2023.\n(2) It shall come into force on such date as the Central Government may, by notification in the Official Gazette, appoint and different dates may be appointed for different provisions of this Act and any reference in any such provision to the commencement of this Act shall be construed as a reference to the coming into force of that provision.",
    "illustrations": [],
    "executiveSummary": "Section 1 is the foundation of the DPDPA - it answers three fundamental questions:",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "2": {
    "num": 2,
    "chapterNum": 1,
    "statutoryText": "2.In this Act, unless the context otherwise requires,—\n(a)\t“Appellate Tribunal” means the Telecom Disputes Settlement and Appellate Tribunal established under section 14 of the Telecom Regulatory Authority of India Act, 1997;\n(b)\t“automated” means any digital process capable of operating automatically in response to instructions given or otherwise for the purpose of processing data;\n(c)\t“Board” means the Data Protection Board of India established by the Central Government under section 18;\n(d)\t“certain legitimate uses” means the uses referred to in section 7;\n(e)\t“Chairperson” means the Chairperson of the Board;\n(f)\t“child” means an individual who has not completed the age of eighteen years;\n(g)\t“Consent Manager” means a person registered with the Board, who acts as a single point of contact to enable a Data Principal to give, manage, review and withdraw her consent through an accessible, transparent and interoperable platform;\n(h)\t“data” means a representation of information, facts, concepts, opinions or instructions in a manner suitable for communication, interpretation or processing by human beings or by automated means;\n(i)\t“Data Fiduciary” means any person who alone or in conjunction with other persons determines the purpose and means of processing of personal data;\n(j)\t“Data Principal” means the individual to whom the personal data relates and where such individual is—\n(i)\ta child, includes the parents or lawful guardian of such a child;\n(ii)\ta person with disability, includes her lawful guardian, acting on her behalf;\n(k)\t“Data Processor” means any person who processes personal data on behalf of a Data Fiduciary;\n(l)\t“Data Protection Officer” means an individual appointed by the Significant Data Fiduciary under clause (a) of sub-section (2) of section 10;\n(m)\t“digital office” means an office that adopts an online mechanism wherein the proceedings, from receipt of intimation or complaint or reference or directions or appeal, as the case may be, to the disposal thereof, are conducted in online or digital mode;\n(n)\t“digital personal data” means personal data in digital form;\n(o)\t“gain” means—\n(i)\ta gain in property or supply of services, whether temporary or permanent; or\n(ii)\tan opportunity to earn remuneration or greater remuneration or to gain a financial advantage otherwise than by way of legitimate remuneration;\n(p)\t“loss” means—\n(i)\ta loss in property or interruption in supply of services, whether temporary or permanent; or\n(ii)\ta loss of opportunity to earn remuneration or greater remuneration or to gain a financial advantage otherwise than by way of legitimate remuneration;\n(q)\t“Member” means a Member of the Board and includes the Chairperson;\n(r)\t“notification” means a notification published in the Official Gazette and the expressions “notify” and “notified” shall be construed accordingly;\n(s)\t“person” includes—\n(i)\tan individual;\n(ii)\ta Hindu undivided family;\n(iii)\ta company;\n(iv)\ta firm;\n(v)\tan association of persons or a body of individuals, whether incorporated or not;\n(vi)\tthe State; and\n(vii)\tevery artificial juristic person, not falling within any of the preceding sub-clauses;\n(t)\t“personal data” means any data about an individual who is identifiable by or in relation to such data;\n(u)\t“personal data breach” means any unauthorised processing of personal data or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises the confidentiality, integrity or availability of personal data;\n(v)\t“prescribed” means prescribed by rules made under this Act;\n(w)\t“proceeding” means any action taken by the Board under the provisions of this Act;\n(x)\t“processing” in relation to personal data, means a wholly or partly automated operation or set of operations performed on digital personal data, and includes operations such as collection, recording, organisation, structuring, storage, adaptation, retrieval, use, alignment or combination, indexing, sharing, disclosure by transmission, dissemination or otherwise making available, restriction, erasure or destruction;\n(y)\t“she” in relation to an individual includes the reference to such individual irrespective of gender;\n(z)\t“Significant Data Fiduciary” means any Data Fiduciary or class of Data Fiduciaries as may be notified by the Central Government under section 10;\n(za) “specified purpose” means the purpose mentioned in the notice given by the Data Fiduciary to the Data Principal in accordance with the provisions of this Act and the rules made thereunder; and\n(zb) “State” means the State as defined under article 12 of the Constitution.",
    "illustrations": [],
    "executiveSummary": "Section 2 is the Rosetta Stone of the DPDPA - it defines 28 key terms that appear throughout the Act.",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "3": {
    "num": 3,
    "chapterNum": 1,
    "statutoryText": "3.Subject to the provisions of this Act, it shall—\n(a)\tapply to the processing of digital personal data within the territory of India where the personal data is collected––\n(i)\tin digital form; or\n(ii)\tin non-digital form and digitised subsequently;\n(b)\talso apply to processing of digital personal data outside the territory of India, if such processing is in connection with any activity related to offering of goods or services to Data Principals within the territory of India;\n(c)\tnot apply to—\n(i)\tpersonal data processed by an individual for any personal or domestic purpose; and\n(ii)\tpersonal data that is made or caused to be made publicly availableby—\n(A)\tthe Data Principal to whom such personal data relates; or\n(B)\tany other person who is under an obligation under any law for the time being in force in India to make such personal data publicly available.\nIllustration.\nX, an individual, while blogging her views, has publicly made available her personal data on social media. In such case, the provisions of this Act shall not apply.",
    "illustrations": [
      "X, an individual, while blogging her views, has publicly made available her personal data on social media. In such case, the provisions of this Act shall not apply."
    ],
    "executiveSummary": "Section 3 defines the APPLICATION of DPDPA - which data processing is subject to the law, and which is exempt.",
    "keyPrinciples": [
      "Default Rule (3(1)): DPDPA applies to processing of digital personal data for offering goods/services to Indians",
      "Four Exemptions (3(2)): (a) Personal/domestic use",
      "(b) Publicly available (voluntarily or legally required)",
      "(c) Enforcing legal rights/claims",
      "(d) Journalism/academic/artistic/literary"
    ],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "4": {
    "num": 4,
    "chapterNum": 2,
    "statutoryText": "4.(1) A person may process the personal data of a Data Principal only in accordance with the provisions of this Act and for a lawful purpose,—\n(a)\tfor which the Data Principal has given her consent; or\n(b)\tfor certain legitimate uses.\n(2) For the purposes of this section, the expression “lawful purpose” means any purpose which is not expressly forbidden by law.\nSCROLL DOWN FOR LEGAL INTERPRETATION",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "5": {
    "num": 5,
    "chapterNum": 2,
    "statutoryText": "5.(1) Every request made to a Data Principal under section 6 for consent shall be accompanied or preceded by a notice given by the Data Fiduciary to the Data Principal, informing her,—\n(i)\tthe personal data and the purpose for which the same is proposed to be processed;\n(ii)\tthe manner in which she may exercise her rights under sub-section (4) of section 6 and section 13; and\n(iii)\tthe manner in which the Data Principal may make a complaint to the Board, in such manner and as may be prescribed.\nIllustration.\nX, an individual, opens a bank account using the mobile app or website of Y, a bank. To complete the Know-Your-Customer requirements under law for opening of bank account, X opts for processing of her personal data by Y in a live, video-based customer identification process. Y shall accompany or precede the request for the personal data with notice to X, describing the personal data and the purpose of its processing.\n(2)\tWhere a Data Principal has given her consent for the processing of her personal data before the date of commencement of this Act,—\n(a)\tthe Data Fiduciary shall, as soon as it is reasonably practicable, give to the Data Principal a notice informing her,––\n(i)\tthe personal data and the purpose for which the same has been processed;\n(ii)\tthe manner in which she may exercise her rights under sub-section (4) of section 6 and section 13; and\n(iii)\tthe manner in which the Data Principal may make a complaint to the Board, in such manner and as may be prescribed.\n(b)\tthe Data Fiduciary may continue to process the personal data until and unless the Data Principal withdraws her consent.\nIllustration.\nX, an individual, gave her consent to the processing of her personal data for an online shopping app or website operated by Y, an e-commerce service provider, before the commencement of this Act. Upon commencement of the Act, Y shall, as soon as practicable, give through email, in-app notification or other effective method information to X, describing the personal data and the purpose of its processing.\n(3)\tThe Data Fiduciary shall give the Data Principal the option to access the contents of the notice referred to in sub-sections (1) and (2) in English or any language specified in the Eighth Schedule to the Constitution.\nApplicable DPDP Rule 2025\nRule 3: Notice given by Data Fiduciary to Data Principal",
    "illustrations": [
      "X, an individual, opens a bank account using the mobile app or website of Y, a bank. To complete the Know-Your-Customer requirements under law for opening of bank account, X opts for processing of her personal data by Y in a live, video-based customer identification process. Y shall accompany or precede the request for the personal data with notice to X, describing the personal data and the purpose of its processing.",
      "X, an individual, gave her consent to the processing of her personal data for an online shopping app or website operated by Y, an e-commerce service provider, before the commencement of this Act. Upon commencement of the Act, Y shall, as soon as practicable, give through email, in-app notification or other effective method information to X, describing the personal data and the purpose of its processing."
    ],
    "executiveSummary": "Section 5 of the DPDPA 2023 embodies what legal scholars call the \"transparency principle\" - the foundational concept that individuals should know when, why, how, and by whom their personal data is being processed.",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 3: Notice given by Data Fiduciary to Data Principal"
    ]
  },
  "6": {
    "num": 6,
    "chapterNum": 2,
    "statutoryText": "6.(1) The consent given by the Data Principal shall be free, specific, informed, unconditional and unambiguous with a clear affirmative action, and shall signify an agreement to the processing of her personal data for the specified purpose and be limited to such personal data as is necessary for such specified purpose.\nIllustration.\nX, an individual, downloads Y, a telemedicine app. Y requests the consent of X for\n(i) the processing of her personal data for making available telemedicine services, and\n(ii) accessing her mobile phone contact list, and X signifies her consent to both. Since phone contact list is not necessary for making available telemedicine services, her consent shall be limited to the processing of her personal data for making available telemedicine services.\n(2)\tAny part of consent referred in sub-section (1) which constitutes an infringement of the provisions of this Act or the rules made thereunder or any other law for the time being in force shall be invalid to the extent of such infringement.\nIllustration.\nX, an individual, buys an insurance policy using the mobile app or website of Y, an insurer. She gives to Y her consent for\n(i) the processing of her personal data by Y for the purpose of issuing the policy, and\n(ii) waiving her right to file a complaint to the Data Protection Board of India. Part (ii) of the consent, relating to waiver of her right to file a complaint, shall be invalid.\n(3)\tEvery request for consent under the provisions of this Act or the rules made thereunder shall be presented to the Data Principal in a clear and plain language, giving her the option to access such request in English or any language specified in the Eighth Schedule to the Constitution and providing the contact details of a Data Protection Officer, where applicable, or of any other person authorised by the Data Fiduciary to respond to any communication from the Data Principal for the purpose of exercise of her rights under the provisions of this Act.\n(4)\tWhere consent given by the Data Principal is the basis of processing of personal data, such Data Principal shall have the right to withdraw her consent at any time, with the ease of doing so being comparable to the ease with which such consent was given.\n(5)\tThe consequences of the withdrawal referred to in sub-section (4) shall be borne by the Data Principal, and such withdrawal shall not affect the legality of processing of the personal data based on consent before its withdrawal.\nIllustration.\nX, an individual, is the user of an online shopping app or website operated by Y, an e-commerce service provider. X consents to the processing of her personal data by Y for the purpose of fulfilling her supply order and places an order for supply of a good while making payment for the same. If X withdraws her consent, Y may stop enabling X to use the app or website for placing orders, but may not stop the processing for supply of the goods already ordered and paid for by X.\n(6)\tIf a Data Principal withdraws her consent to the processing of personal data under sub-section (5), the Data Fiduciary shall, within a reasonable time, cease and cause its Data Processors to cease processing the personal data of such Data Principal unless such processing without her consent is required or authorised under the provisions of this Act or the rules made thereunder or any other law for the time being in force in India.\nIllustration.\nX, a telecom service provider, enters into a contract with Y, a Data Processor, for emailing telephone bills to the customers of X. Z, a customer of X, who had earlier given her consent to X for the processing of her personal data for emailing of bills, downloads the mobile app of X and opts to receive bills only on the app. X shall itself cease, and shall cause Y to cease, the processing of the personal data of Z for emailing bills.\n(7)\tThe Data Principal may give, manage, review or withdraw her consent to the Data Fiduciary through a Consent Manager.\n(8)\tThe Consent Manager shall be accountable to the Data Principal and shall act on her behalf in such manner and subject to such obligations as may be prescribed.\n(9)\tEvery Consent Manager shall be registered with the Board in such manner and subject to such technical, operational, financial and other conditions as may be prescribed.\n(10)Where a consent given by the Data Principal is the basis of processing of personal data and a question arises in this regard in a proceeding, the Data Fiduciary shall be obliged to prove that a notice was given by her to the Data Principal and consent was given by such Data Principal to the Data Fiduciary in accordance with the provisions of this Act and the rules made thereunder.\nApplicable DPDP Rule 2025\nRule 4: Registration and Obligations of Consent Manager\nRead More on Childrens Consent The Rule 10 of DPDP Rules and its Legal Interpretation\nRead more on BLOG : Consent under DPDPA - Comprehensive Understanding\nRead more on BLOG : Childrens of illiterate parents BANNED from social media IN INDIA?\nRead more on BLOG : Understanding the Modern Role of a Consent Manager Under DPDPA and DPDP Rules 2025?\"",
    "illustrations": [
      "X, an individual, downloads Y, a telemedicine app. Y requests the consent of X for (i) the processing of her personal data for making available telemedicine services, and (ii) accessing her mobile phone contact list, and X signifies her consent to both. Since phone contact list is not necessary for making available telemedicine services, her consent shall be limited to the processing of her personal data for making available telemedicine services.",
      "X, an individual, buys an insurance policy using the mobile app or website of Y, an insurer. She gives to Y her consent for (i) the processing of her personal data by Y for the purpose of issuing the policy, and (ii) waiving her right to file a complaint to the Data Protection Board of India. Part (ii) of the consent, relating to waiver of her right to file a complaint, shall be invalid.",
      "X, an individual, is the user of an online shopping app or website operated by Y, an e-commerce service provider. X consents to the processing of her personal data by Y for the purpose of fulfilling her supply order and places an order for supply of a good while making payment for the same. If X withdraws her consent, Y may stop enabling X to use the app or website for placing orders, but may not stop the processing for supply of the goods already ordered and paid for by X.",
      "X, a telecom service provider, enters into a contract with Y, a Data Processor, for emailing telephone bills to the customers of X. Z, a customer of X, who had earlier given her consent to X for the processing of her personal data for emailing of bills, downloads the mobile app of X and opts to receive bills only on the app. X shall itself cease, and shall cause Y to cease, the processing of the personal data of Z for emailing bills."
    ],
    "executiveSummary": "Section 6 is the crown jewel of the DPDPA 2023. While Section 4 establishes that processing requires consent or legitimate use, Section 6 defines what valid consent actually means.",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 4: Registration and Obligations of Consent Manager",
      "Rule 10 of DPDP Rules and its"
    ]
  },
  "7": {
    "num": 7,
    "chapterNum": 2,
    "statutoryText": "7.\tA Data Fiduciary may process personal data of a Data Principal for any of following uses, namely:—\n(a)for the specified purpose for which the Data Principal has voluntarily provided her personal data to the Data Fiduciary, and in respect of which she has not indicated to the Data Fiduciary that she does not consent to the use of her personal data.\nIllustrations.\n(I)\tX, an individual, makes a purchase at Y, a pharmacy. She voluntarily provides Y her personal data and requests Y to acknowledge receipt of the payment made for the purchase by sending a message to her mobile phone. Y may process the personal data of X for the purpose of sending the receipt.\n(II)\tX, an individual, electronically messages Y, a real estate broker, requesting Y to help identify a suitable rented accommodation for her and shares her personal data for this purpose. Y may process her personal data to identify and intimate to her the details of accommodation available on rent. Subsequently, X informs Y that X no longer needs help from Y. Y shall cease to process the personal data of X;\n(b)\tfor the State and any of its instrumentalities to provide or issue to the Data Principal such subsidy, benefit, service, certificate, licence or permit as may be prescribed, where––\n(i)\tshe has previously consented to the processing of her personal data by the State or any of its instrumentalities for any subsidy, benefit, service, certificate, licence or permit; or\n(ii)\tsuch personal data is available in digital form in, or in non-digital form and digitised subsequently from, any database, register, book or other document which is maintained by the State or any of its instrumentalities and is notified by the Central Government,\nsubject to standards followed for processing being in accordance with the policy issued by the Central Government or any law for the time being in force for governance of personal data.\nIllustration.\nX. a pregnant woman, enrols herself on an app or website to avail of government’s maternity benefits programme, while consenting to provide her personal data for the purpose of availing of such benefits. Government may process the personal data of X processing to determine her eligibility to receive any other prescribed benefit from the government;\n(c)\tfor the performance by the State or any of its instrumentalities of any function under any law for the time being in force in India or in the interest of sovereignty and integrity of India or security of the State;\n(d)\tfor fulfilling any obligation under any law for the time being in force in India on any person to disclose any information to the State or any of its instrumentalities, subject to such processing being in accordance with the provisions regarding disclosure of such information in any other law for the time being in force;\n(e)\tfor compliance with any judgment or decree or order issued under any law for the time being in force in India, or any judgment or order relating to claims of a contractual or civil nature under any law for the time being in force outside India;\n(f)\tfor responding to a medical emergency involving a threat to the life or immediate threat to the health of the Data Principal or any other individual;\n(g)\tfor taking measures to provide medical treatment or health services to any individual during an epidemic, outbreak of disease, or any other threat to public health;\n(h)\tfor taking measures to ensure safety of, or provide assistance or services to, any individual during any disaster, or any breakdown of public order.\nExplanation.—For the purposes of this clause, the expression “disaster” shall have the same meaning as assigned to it in clause (d) of section 2 of the Disaster Management Act, 2005; or\n(i)\tfor the purposes of employment or those related to safeguarding the employer from loss or liability, such as prevention of corporate espionage, maintenance of confidentiality of trade secrets, intellectual property, classified information or provision of any service or benefit sought by a Data Principal who is an employee.\nApplicable DPDP Rule 2025\nRule 7: Notice given by Data Fiduciary to Data Principal",
    "illustrations": [
      "X. a pregnant woman, enrols herself on an app or website to avail of government’s maternity benefits programme, while consenting to provide her personal data for the purpose of availing of such benefits. Government may process the personal data of X processing to determine her eligibility to receive any other prescribed benefit from the government; (c) for the performance by the State or any of its instrumentalities of any function under any law for the time being in force in India or in the interest of sovereignty and integrity of India or security of the State; (d) for fulfilling any obligation under any law for the time being in force in India on any person to disclose any information to the State or any of its instrumentalities, subject to such processing being in accordance with the provisions regarding disclosure of such information in any other law for the time being in force; (e) for compliance with any judgment or decree or order issued under any law for the time being in force in India, or any judgment or order relating to claims of a contractual or civil nature under any law for the time being in force outside India; (f) for responding to a medical emergency involving a threat to the life or immediate threat to the health of the Data Principal or any other individual; (g) for taking measures to provide medical treatment or health services to any individual during an epidemic, outbreak of disease, or any other threat to public health; (h) for taking measures to ensure safety of, or provide assistance or services to, any individual during any disaster, or any breakdown of public order."
    ],
    "executiveSummary": "Section 7 of the Digital Personal Data Protection Act, 2023 represents the legislative answer to perhaps the most profound question in modern data protection law: When can personal data be processed without explicit consent?",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 7: Notice given by Data Fiduciary to Data Principal"
    ]
  },
  "8": {
    "num": 8,
    "chapterNum": 2,
    "statutoryText": "8.(1) A Data Fiduciary shall, irrespective of any agreement to the contrary or failure of a Data Principal to carry out the duties provided under this Act, be responsible for complying with the provisions of this Act and the rules made thereunder in respect of any processing undertaken by it or on its behalf by a Data Processor.\n(2)\tA Data Fiduciary may engage, appoint, use or otherwise involve a Data Processor to process personal data on its behalf for any activity related to offering of goods or services to Data Principals only under a valid contract.\n(3)\tWhere personal data processed by a Data Fiduciary is likely to be—\n(a)\tused to make a decision that affects the Data Principal; or\n(b)\tdisclosed to another Data Fiduciary,\nthe Data Fiduciary processing such personal data shall ensure its completeness, accuracy and consistency.\n(4)\tA Data Fiduciary shall implement appropriate technical and organisational measures to ensure effective observance of the provisions of this Act and the rules made thereunder.\n(5)\tA Data Fiduciary shall protect personal data in its possession or under its control, including in respect of any processing undertaken by it or on its behalf by a Data Processor, by taking reasonable security safeguards to prevent personal data breach.\n(6)\tIn the event of a personal data breach, the Data Fiduciary shall give the Board and each affected Data Principal, intimation of such breach in such form and manner as may be prescribed.\n(7)\tA Data Fiduciary shall, unless retention is necessary for compliance with any law for the time being in force,—\n(a)\terase personal data, upon the Data Principal withdrawing her consent or as soon as it is reasonable to assume that the specified purpose is no longer being served, whichever is earlier; and\n(b)\tcause its Data Processor to erase any personal data that was made available by the Data Fiduciary for processing to such Data Processor.\nIllustrations.\n(I)\tX, an individual, registers herself on an online marketplace operated by Y, an e-commerce service provider. X gives her consent to Y for the processing of her personal data for selling her used car. The online marketplace helps conclude the sale. Y shall no longer retain her personal data.\n(II\tX, an individual, decides to close her savings account with Y, a bank. Y is required by law applicable to banks to maintain the record of the identity of its clients for a period of ten years beyond closing of accounts. Since retention is necessary for compliance with law, Y shall retain X’s personal data for the said period.\n(8)\tThe purpose referred to in clause (a) of sub-section (7) shall be deemed to no longer be served, if the Data Principal does not––\n(a)\tapproach the Data Fiduciary for the performance of the specified purpose;\nand\n(b)\texercise any of her rights in relation to such processing,for such time period as may be prescribed, and different time periods may be prescribed for different classes of Data Fiduciaries and for different purposes.\n(9)\tA Data Fiduciary shall publish, in such manner as may be prescribed, the business contact information of a Data Protection Officer, if applicable, or a person who is able to answer on behalf of the Data Fiduciary, the questions, if any, raised by the Data Principal about the processing of her personal data.\n(10)A Data Fiduciary shall establish an effective mechanism to redress the grievances of Data Principals.\n(11)For the purposes of this section, it is hereby clarified that a Data Principal shall be considered as not having approached the Data Fiduciary for the performance of the specified purpose, in any period during which she has not initiated contact with the Data Fiduciary for such performance, in person or by way of communication in electronic or physical form.\nSCROLL DOWN for LEGAL INTERPRETATION\nApplicable DPDP Rule 2025\nRule 6: Reasonable Security Safeguards\nRule 7: Intimation of Personal Data Breach\nRule 8: Time Period for Specified Purpose to be Deemed as No Longer Being Served\nRule 9: Contact Information of Person to Answer Questions About Processing",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 6: Reasonable Security Safeguards",
      "Rule 7: Intimation of Personal Data Breach"
    ]
  },
  "9": {
    "num": 9,
    "chapterNum": 2,
    "statutoryText": "9.(1) The Data Fiduciary shall, before processing any personal data of a child or a person with disability who has a lawful guardian obtain verifiable consent of the parent of such child or the lawful guardian, as the case may be, in such manner as may be prescribed.\nExplanation.—For the purpose of this sub-section, the expression “consent of the parent” includes the consent of lawful guardian, wherever applicable.\n(2)\tA Data Fiduciary shall not undertake such processing of personal data that is likely to cause any detrimental effect on the well-being of a child.\n(3)\tA Data Fiduciary shall not undertake tracking or behavioural monitoring of children or targeted advertising directed at children.\n(4)\tThe provisions of sub-sections (1) and (3) shall not be applicable to processing of personal data of a child by such classes of Data Fiduciaries or for such purposes, and subject to such conditions, as may be prescribed.\n(5)\tThe Central Government may, if satisfied that a Data Fiduciary has ensured that its processing of personal data of children is done in a manner that is verifiably safe, notify for such processing by such Data Fiduciary the age above which that Data Fiduciary shall be exempt from the applicability of all or any of the obligations under sub-sections (1) and (3) in respect of processing by that Data Fiduciary as the notification may specify.\nApplicable DPDP Rule 2025\nRule 10: Verifiable Consent for Processing of Personal Data of Child or of Person with Disability Who has Lawful Guardian\nRule 11: Exemptions from certain obligations applicable to processing of personal data of child\nRead More on The Rule 10 of DPDP Rules and its Legal Interpretation\nRead more on BLOG : Childrens of illiterate parents BANNED from social media IN INDIA?\nRead more on BLOG : Consent under DPDPA - Comprehensive Understanding",
    "illustrations": [],
    "executiveSummary": "Section 9 represents a paradigm shift in how Indian law views children in the digital ecosystem. For the first time, statutory law recognizes that children are not simply \"small adults\" - they are a vulnerable population requiring heightened protection in the data economy.",
    "keyPrinciples": [
      "Age 18 is the Bright Line: No exceptions, no \"mature minor\" doctrine",
      "Parents are Gatekeepers: Verifiable consent required BEFORE processing",
      "Well-Being First: Processing harmful to children is forbidden",
      "Triple Lock: NO tracking, NO profiling, NO targeted ads - EVER",
      "No Consent Override: Section 9(3) prohibitions apply even with parental consent"
    ],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 10: Verifiable Consent for Processing of Personal Data of Child or of Person with Disability Who has Lawful Guardian",
      "Rule 11: Exemptions from certain obligations applicable to processing of personal data of child"
    ]
  },
  "10": {
    "num": 10,
    "chapterNum": 2,
    "statutoryText": "10.(1) The Central Government may notify any Data Fiduciary or class of Data Fiduciaries as Significant Data Fiduciary, on the basis of an assessment of such relevant factors as it may determine, including—\n(a) the volume and sensitivity of personal data processed;\n(b)\trisk to the rights of Data Principal;\n(c)\tpotential impact on the sovereignty and integrity of India;\n(d)\trisk to electoral democracy;\n(e)\tsecurity of the State; and\n(f)\tpublic order.\n(2)\tThe Significant Data Fiduciary shall—\n(a)\tappoint a Data Protection Officer who shall—\n(i)\trepresent the Significant Data Fiduciary under the provisions of this Act;\n(ii)\tbe based in India;\n(iii)\tbe an individual responsible to the Board of Directors or similargoverning body of the Significant Data Fiduciary; and\n(iv)\tbe the point of contact for the grievance redressal mechanism under the provisions of this Act;\n(b)\tappoint an independent data auditor to carry out data audit, who shall evaluate the compliance of the Significant Data Fiduciary in accordance with the provisions of this Act; and\n(c)\tundertake the following other measures, namely:—\n(i)\tperiodic Data Protection Impact Assessment, which shall be a process comprising a description of the rights of Data Principals and the purpose of processing of their personal data, assessment and management of the risk to the rights of the Data Principals, and such other matters regarding such process as may be prescribed;\n(ii)\tperiodic audit; and\n(iii)\tsuch other measures, consistent with the provisions of this Act, as may be prescribed.\nApplicable DPDP Rule 2025\nRule 12: Additional obligations of Significant Data Fiduciary",
    "illustrations": [],
    "executiveSummary": "Section 10 introduces a risk-based, tiered approach to data protection regulation. Not all Data Fiduciaries are equal. Some process massive volumes of sensitive data, affecting millions or billions of individuals. These entities deserve heightened scrutiny.",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 12: Additional obligations of Significant Data Fiduciary"
    ]
  },
  "11": {
    "num": 11,
    "chapterNum": 3,
    "statutoryText": "11.(1) The Data Principal shall have the right to obtain from the Data Fiduciary to whom she has previously given consent, including consent as referred to in clause (a) of section 7 (hereinafter referred to as the said Data Fiduciary), for processing of personal data, upon making to it a request in such manner as may be prescribed,—\n(a)\ta summary of personal data which is being processed by such Data Fiduciary and the processing activities undertaken by that Data Fiduciary with respect to such personal data;\n(b)\tthe identities of all other Data Fiduciaries and Data Processors with whom the personal data has been shared by such Data Fiduciary, along with a description of the personal data so shared; and\n(c)\tany other information related to the personal data of such Data Principal and its processing, as may be prescribed.\n(2) Nothing contained in clause (b) or clause (c) of sub-section (1) shall apply in respect of the sharing of any personal data by the said Data Fiduciary with any other Data Fiduciary authorised by law to obtain such personal data, where such sharing is pursuantto a request made in writing by such other Data Fiduciary for the purpose of prevention or detection or investigation of offences or cyber incidents, or for prosecution or punishment of offences.\nApplicable DPDP Rule 2025\nRule 13: Rights of Data Principals",
    "illustrations": [],
    "executiveSummary": "Section 11 is the \"transparency cornerstone\" of the DPDPA. It gives Data Principals the fundamental right to ask: \"What do you know about me?\"",
    "keyPrinciples": [
      "Consent = Access Right: If you consented, you can access",
      "Three Components: (a) Data summary & processing, (b) Sharing disclosure, (c) Other prescribed info",
      "Plain Language Requirement: Summaries must be understandable, not technical dumps",
      "30-Day Response: Data Fiduciaries must respond within 30 days (extendable to 60)",
      "First Request Free: No charge for first annual access request"
    ],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 13: Rights of Data Principals"
    ]
  },
  "12": {
    "num": 12,
    "chapterNum": 3,
    "statutoryText": "12.(1) A Data Principal shall have the right to correction, completion, updating and erasure of her personal data for the processing of which she has previously given consent, including consent as referred to in clause (a) of section 7, in accordance with any requirement or procedure under any law for the time being in force.\n(2)\tA Data Fiduciary shall, upon receiving a request for correction, completion or updating from a Data Principal,—\n(a)\tcorrect the inaccurate or misleading personal data;\n(b)\tcomplete the incomplete personal data; and\n(c)\tupdate the personal data.\n(3)\tA Data Principal shall make a request in such manner as may be prescribed to the Data Fiduciary for erasure of her personal data, and upon receipt of such a request, the Data Fiduciary shall erase her personal data unless retention of the same is necessary for the specified purpose or for compliance with any law for the time being in force.\nApplicable DPDP Rule 2025\nRule 13: Rights of Data Principals",
    "illustrations": [],
    "executiveSummary": "Section 12 recognizes a fundamental truth: data about you should be accurate, and you should be able to delete it when you no longer want it processed.",
    "keyPrinciples": [
      "Four Rights: Correction, Completion, Updating, Erasure",
      "Ripple Effect: Corrections cascade to all downstream entities (12(3))",
      "Burden of Proof: You must prove data is wrong (reasonable standard)",
      "True Erasure: Not just \"soft delete\" - permanent removal",
      "Two Exceptions: Disproportionate effort, Legal retention"
    ],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 13: Rights of Data Principals"
    ]
  },
  "13": {
    "num": 13,
    "chapterNum": 3,
    "statutoryText": "13.(1) A Data Principal shall have the right to have readily available means of grievance redressal provided by a Data Fiduciary or Consent Manager in respect of any act or omission of such Data Fiduciary or Consent Manager regarding the performance of its obligations in relation to the personal data of such Data Principal or the exercise of her rights under the provisions of this Act and the rules made thereunder.\n(2)\tThe Data Fiduciary or Consent Manager shall respond to any grievances referred to in sub-section (1) within such period as may be prescribed from the date of its receipt for all or any class of Data Fiduciaries.\n(3)\tThe Data Principal shall exhaust the opportunity of redressing her grievance under this section before approaching the Board.\nApplicable DPDP Rule 2025\nRule 13: Rights of Data Principals",
    "illustrations": [],
    "executiveSummary": "Section 13 creates a two-tier grievance redressal mechanism :",
    "keyPrinciples": [
      "Two-Tier System: Fiduciary first, Board second",
      "30-Day Response: Data Fiduciaries must respond",
      "No Satisfaction = Escalation: Board complaint if unhappy",
      "Nominal Fee: ₹500 (₹100 for vulnerable groups)",
      "Board Powers: Can investigate, order compliance, impose penalties"
    ],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 13: Rights of Data Principals"
    ]
  },
  "14": {
    "num": 14,
    "chapterNum": 3,
    "statutoryText": "14.(1) A Data Principal shall have the right to nominate, in such manner as may be prescribed, any other individual, who shall, in the event of death or incapacity of the Data Principal, exercise the rights of the Data Principal in accordance with the provisions of this Act and the rules made thereunder.\n(2)\tFor the purposes of this section, the expression “incapacity” means inability to exercise the rights of the Data Principal under the provisions of this Act or the rules made thereunder due to unsoundness of mind or infirmity of body.\nApplicable DPDP Rule 2025\nRule 13: Rights of Data Principals",
    "illustrations": [],
    "executiveSummary": "Section 14 is the DPDPA's \"digital will\" provision - allowing you to decide WHO controls your data after death or incapacity.",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 13: Rights of Data Principals"
    ]
  },
  "15": {
    "num": 15,
    "chapterNum": 3,
    "statutoryText": "15.A Data Principal shall perform the following duties, namely:—\n(a)\tcomply with the provisions of all applicable laws for the time being in force while exercising rights under the provisions of this Act;\n(b)\tto ensure not to impersonate another person while providing her personal data for a specified purpose;\n(c)\tto ensure not to suppress any material information while providing her personal data for any document, unique identifier, proof of identity or proof of address issued by the State or any of its instrumentalities;\n(d)\tto ensure not to register a false or frivolous grievance or complaint with a Data Fiduciary or the Board; and\n(e)\tto furnish only such information as is verifiably authentic, while exercising the right to correction or erasure under the provisions of this Act or the rules made thereunder.\nApplicable DPDP Rule 2025\nRule 13: Rights of Data Principals",
    "illustrations": [],
    "executiveSummary": "Sections 4-14 give Data Principals powerful rights. Section 15 says: \"Don't abuse them.\"",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 13: Rights of Data Principals"
    ]
  },
  "16": {
    "num": 16,
    "chapterNum": 4,
    "statutoryText": "16.(1) The Central Government may, by notification, restrict the transfer of personal data by a Data Fiduciary for processing to such country or territory outside India as may be so notified.\n(2) Nothing contained in this section shall restrict the applicability of any law for the time being in force in India that provides for a higher degree of protection for or restriction on transfer of personal data by a Data Fiduciary outside India in relation to any personal data or Data Fiduciary or class thereof.\nApplicable DPDP Rule 2025\nRule 14: Processing of Personal Data Outside India",
    "illustrations": [],
    "executiveSummary": "Section 16 regulates the export of Indian personal data to foreign countries - a critical provision in our globally connected digital economy.",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 14: Processing of Personal Data Outside India"
    ]
  },
  "17": {
    "num": 17,
    "chapterNum": 4,
    "statutoryText": "17.(1) The provisions of Chapter II, except sub-sections (1) and (5) of section 8, and those of Chapter III and section 16 shall not apply where—\n(a)\tthe processing of personal data is necessary for enforcing any legal right or claim;\n(b)\tthe processing of personal data by any court or tribunal or any other bodyin India which is entrusted by law with the performance of any judicial or quasi-judicial or regulatory or supervisory function, where such processing is necessary for the performance of such function;\n(c)\tpersonal data is processed in the interest of prevention, detection, investigation or prosecution of any offence or contravention of any law for the time being in force in India;\n(d)\tpersonal data of Data Principals not within the territory of India is processed pursuant to any contract entered into with any person outside the territory of India by any person based in India;\n(e)\tthe processing is necessary for a scheme of compromise or arrangement or merger or amalgamation of two or more companies or a reconstruction by way of demerger or otherwise of a company, or transfer of undertaking of one or more company to another company, or involving division of one or more companies, approved by a court or tribunal or other authority competent to do so by any law for the time being in force; and\n(f)\tthe processing is for the purpose of ascertaining the financial information and assets and liabilities of any person who has defaulted in payment due on account of a loan or advance taken from a financial institution, subject to such processing being in accordance with the provisions regarding disclosure of information or data in any other law for the time being in force.\nExplanation.—For the purposes of this clause, the expressions “default” and “financial institution” shall have the meanings respectively assigned to them in sub-sections (12) and (14) of section 3 of the Insolvency and Bankruptcy Code, 2016.\nIllustration.\nX, an individual, takes a loan from Y, a bank. X defaults in paying her monthly loan repayment instalment on the date on which it falls due. Y may process the personal data of X for ascertaining her financial information and assets and liabilities.\n(2)\tThe provisions of this Act shall not apply in respect of the processing of personal data—\n(a)\tby such instrumentality of the State as the Central Government may notify, in the interests of sovereignty and integrity of India, security of the State, friendly relations with foreign States, maintenance of public order or preventing incitement to any cognizable offence relating to any of these, and the processing by the Central Government of any personal data that such instrumentality may furnish to it; and\n(b)\tnecessary for research, archiving or statistical purposes if the personal data is not to be used to take any decision specific to a Data Principal and such processing is carried on in accordance with such standards as may be prescribed.\n(3)\tThe Central Government may, having regard to the volume and nature of personal data processed, notify certain Data Fiduciaries or class of Data Fiduciaries, including startups, as Data Fiduciaries to whom the provisions of section 5, sub-sections (3) and (7) of section 8 and sections 10 and 11 shall not apply.\nExplanation.—For the purposes of this sub-section, the term “startup” means a private limited company or a partnership firm or a limited liability partnership incorporated in India, which is eligible to be and is recognised as such in accordance with the criteria and process notified by the department to which matters relating to startups are allocated in the Central Government.\n(4)\tIn respect of processing by the State or any instrumentality of the State, the provisions of sub-section (7) of section 8 and sub-section (3) of section 12 and, where such processing is for a purpose that does not include making of a decision that affects the Data Principal, sub-section (2) of section 12 shall not apply.\n(5)\tThe Central Government may, before expiry of five years from the date of commencement of this Act, by notification, declare that any provision of this Act shall not apply to such Data Fiduciary or classes of Data Fiduciaries for such period as may be specified in the notification.\nApplicable DPDP Rule 2025\nRule 15: Exemption from Act for Research, Archiving or Statistical Purpose",
    "illustrations": [
      "X, an individual, takes a loan from Y, a bank. X defaults in paying her monthly loan repayment instalment on the date on which it falls due. Y may process the personal data of X for ascertaining her financial information and assets and liabilities."
    ],
    "executiveSummary": "Section 17 carves out exemptions - situations where DPDPA's stringent requirements DON'T apply.",
    "keyPrinciples": [
      "Exemptions are Exceptions: Rule is protection, exemption is narrow exception",
      "Necessity Requirement: Exemption only when processing is truly necessary",
      "Proportionality: Extent of exemption must be proportionate to purpose",
      "Safeguards Remain: Even exempt processing subject to some oversight",
      "Judicial Review: Courts can review if exemptions are abused"
    ],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 15: Exemption from Act for Research, Archiving or Statistical Purpose"
    ]
  },
  "18": {
    "num": 18,
    "chapterNum": 5,
    "statutoryText": "18.(1) With effect from such date as the Central Government may, by notification, appoint, there shall be established, for the purposes of this Act, a Board to be called the Data Protection Board of India.\n(2)\tThe Board shall be a body corporate by the name aforesaid, having perpetual succession and a common seal, with power, subject to the provisions of this Act, to acquire, hold and dispose of property, both movable and immovable, and to contract and shall, by the said name, sue or be sued.\n(3)\tThe headquarters of the Board shall be at such place as the Central Government may notify.\nApplicable DPDP Rule 2025\nRule 17: Appointment of Chairperson and Other Members",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 17: Appointment of Chairperson and Other Members"
    ]
  },
  "19": {
    "num": 19,
    "chapterNum": 5,
    "statutoryText": "19.(1) The Board shall consist of a Chairperson and such number of other Members as the Central Government may notify.\n(2)\tThe Chairperson and other Members shall be appointed by the Central Government in such manner as may be prescribed.\n(3)\tThe Chairperson and other Members shall be a person of ability, integrity and standing who possesses special knowledge or practical experience in the fields of data governance, administration or implementation of laws related to social or consumer protection, dispute resolution, information and communication technology, digital economy, law, regulation or techno-regulation, or in any other field which in the opinion of the Central Government may be useful to the Board, and at least one among them shall be an expert in the field of law.\nApplicable DPDP Rule 2025\nRule 17: Appointment of Chairperson and Other Members",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 17: Appointment of Chairperson and Other Members"
    ]
  },
  "20": {
    "num": 20,
    "chapterNum": 5,
    "statutoryText": "20.(1) The salary, allowances and other terms and conditions of service of the Chairperson and other Members shall be such as may be prescribed, and shall not be varied to their disadvantage after their appointment.\n(2) The Chairperson and other Members shall hold office for a term of two years and shall be eligible for re-appointment.\nApplicable DPDP Rule 2025\nRule 17: Salary, Allowances and Other Terms and Conditions of Service of Chairperson and Other Members",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 17: Salary, Allowances and Other Terms and Conditions of Service of Chairperson and Other Members"
    ]
  },
  "21": {
    "num": 21,
    "chapterNum": 5,
    "statutoryText": "21.(1) A person shall be disqualified for being appointed and continued as the Chairperson or a Member, if she—\n(a)\thas been adjudged as an insolvent;\n(b)\thas been convicted of an offence, which in the opinion of the Central Government, involves moral turpitude;\n(c)\thas become physically or mentally incapable of acting as a Member;\n(d)\thas acquired such financial or other interest, as is likely to affect prejudicially her functions as a Member; or\n(e)\thas so abused her position as to render her continuance in office prejudicial to the public interest.\n(2) The Chairperson or Member shall not be removed from her office by the Central Government unless she has been given an opportunity of being heard in the matter.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "22": {
    "num": 22,
    "chapterNum": 5,
    "statutoryText": "22.(1) The Chairperson or any other Member may give notice in writing to the Central Government of resigning from her office, and such resignation shall be effective from the date on which the Central Government permits her to relinquish office, or upon expiry of a period of three months from the date of receipt of such notice, or upon a duly appointed successor entering upon her office, or upon the expiry of the term of her office, whichever is earliest.\n(2)\tA vacancy caused by the resignation or removal or death of the Chairperson or any other Member, or otherwise, shall be filled by fresh appointment in accordance with the provisions of this Act.\n(3)\tThe Chairperson and any other Member shall not, for a period of one year from the date on which they cease to hold such office, except with the previous approval of the Central Government, accept any employment, and shall also disclose to the Central Government any subsequent acceptance of employment with any Data Fiduciary against whom proceedings were initiated by or before such Chairperson or other Member.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "23": {
    "num": 23,
    "chapterNum": 5,
    "statutoryText": "23.1) The Board shall observe such procedure in regard to the holding of and transaction of business at its meetings, including by digital means, and authenticate its orders, directions and instruments in such manner as may be prescribed.\n(2)\tNo act or proceeding of the Board shall be invalid merely by reason of—\n(a)\tany vacancy in or any defect in the constitution of the Board;\n(b)\tany defect in the appointment of a person acting as the Chairperson or other Member of the Board; or\n(c)\tany irregularity in the procedure of the Board, which does not affect the merits of the case.\n(3)\tWhen the Chairperson is unable to discharge her functions owing to absence, illness or any other cause, the senior-most Member shall discharge the functions of the Chairperson until the date on which the Chairperson resumes her duties.\nApplicable DPDP Rule 2025\nRule 18: Procedure for Meetings of Board and Authentication of Its Orders, Directions and Instruments",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 18: Procedure for Meetings of Board and Authentication of Its Orders, Directions and Instruments"
    ]
  },
  "24": {
    "num": 24,
    "chapterNum": 5,
    "statutoryText": "24.\tThe Board may, with previous approval of the Central Government, appoint such officers and employees as it may deem necessary for the efficient discharge of its functions under the provisions of this Act, on such terms and conditions of appointment and service as may be prescribed.\nApplicable DPDP Rule 2025\nRule 20: Terms and Conditions of Appointment and Service of Officers and Employees of Board",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 20: Terms and Conditions of Appointment and Service of Officers and Employees of Board"
    ]
  },
  "25": {
    "num": 25,
    "chapterNum": 5,
    "statutoryText": "25.The Chairperson, Members, officers and employees of the Board shall be deemed, when acting or purporting to act in pursuance of provisions of this Act, to be public servants within the meaning of section 21 of the Indian Penal Code.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "26": {
    "num": 26,
    "chapterNum": 5,
    "statutoryText": "26.The Chairperson shall exercise the following powers, namely:—\n__(a)\tgeneral superintendence and giving direction in respect of all administrative matters of the Board;\n__(b)\tauthorise any officer of the Board to scrutinise any intimation, complaint, reference or correspondence addressed to the Board; and\n__(c)\tauthorise performance of any of the functions of the Board and conduct any of its proceedings, by an individual Member or groups of Members and to allocate proceedings among them",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "27": {
    "num": 27,
    "chapterNum": 6,
    "statutoryText": "27.(1) The Board shall exercise and perform the following powers and functions, namely:—\n(a)\ton receipt of an intimation of personal data breach under sub-section (6) of section 8, to direct any urgent remedial or mitigation measures in the event of a personal data breach, and to inquire into such personal data breach and impose penalty as provided in this Act;\n(b)\ton a complaint made by a Data Principal in respect of a personal data breach or a breach in observance by a Data Fiduciary of its obligations in relation to her personal data or the exercise of her rights under the provisions of this Act, or on a reference made to it by the Central Government or a State Government, or in compliance of the directions of any court, to inquire into such breach and impose penalty as provided in this Act;\n(c)\ton a complaint made by a Data Principal in respect of a breach in observance by a Consent Manager of its obligations in relation to her personal data, to inquire into such breach and impose penalty as provided in this Act;\n(d)\ton receipt of an intimation of breach of any condition of registration of a Consent Manager, to inquire into such breach and impose penalty as provided in this Act; and\n(e)\ton a reference made by the Central Government in respect of the breach in observance of the provisions of sub-section (2) of section 37 by an intermediary, to inquire into such breach and impose penalty as provided in this Act.\n(2)\tThe Board may, for the effective discharge of its functions under the provisions of this Act, after giving the person concerned an opportunity of being heard and after recording reasons in writing, issue such directions as it may consider necessary to such person, who shall be bound to comply with the same.\n(3)\tThe Board may, on a representation made to it by a person affected by a direction issued under sub-section (1) or sub-section (2), or on a reference made by the Central Government, modify, suspend, withdraw or cancel such direction and, while doing so, impose such conditions as it may deem fit, subject to which the modification, suspension, withdrawal or cancellation shall have effect.\nApplicable DPDP Rule 2025\nRule 19: Functioning of Board as Digital Office",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 19: Functioning of Board as Digital Office"
    ]
  },
  "28": {
    "num": 28,
    "chapterNum": 6,
    "statutoryText": "28.(1) The Board shall function as an independent body and shall, as far as practicable, function as a digital office, with the receipt of complaints and the allocation, hearing and pronouncement of decisions in respect of the same being digital by design, and adopt such techno-legal measures as may be prescribed.\n(2)\tThe Board may, on receipt of an intimation or complaint or reference or directions as referred to in sub-section (1) of section 27, take action in accordance with the provisions of this Act and the rules made thereunder.\n(3)\tThe Board shall determine whether there are sufficient grounds to proceed with an inquiry.\n(4)\tIn case the Board determines that there are insufficient grounds, it may, for reasons to be recorded in writing, close the proceedings.\n(5)\tIn case the Board determines that there are sufficient grounds to proceed with inquiry, it may, for reasons to be recorded in writing, inquire into the affairs of any person for ascertaining whether such person is complying with or has complied with the provisions of this Act.\n(6)\tThe Board shall conduct such inquiry following the principles of natural justice and shall record reasons for its actions during the course of such inquiry.\n(7)\tFor the purposes of discharging its functions under this Act, the Board shall have the same powers as are vested in a civil court under the Code of Civil Procedure, 1908, in respect of matters relating to—\n(a)\tsummoning and enforcing the attendance of any person and examining her on oath;\n(b)\treceiving evidence of affidavit requiring the discovery and production of documents;\n(c)\tinspecting any data, book, document, register, books of account or any other document; and\n(d)\tsuch other matters as may be prescribed.\n(8)\tThe Board or its officers shall not prevent access to any premises or take into custody any equipment or any item that may adversely affect the day-to-day functioning of a person.\n(9)\tThe Board may require the services of any police officer or any officer of the Central Government or a State Government to assist it for the purposes of this section and it shall be the duty of every such officer to comply with such requisition.\n(10)\tDuring the course of the inquiry, if the Board considers it necessary, it may for reasons to be recorded in writing, issue interim orders after giving the person concerned an opportunity of being heard.\n(11)\tOn completion of the inquiry and after giving the person concerned an opportunity of being heard, the Board may for reasons to be recorded in writing, either close the proceedings or proceed in accordance with section 33.\n(12)\tAt any stage after receipt of a complaint, if the Board is of the opinion that the complaint is false or frivolous, it may issue a warning or impose costs on the complainant.\nApplicable DPDP Rule 2025\nRule 19: Functioning of Board as Digital Office",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 19: Functioning of Board as Digital Office"
    ]
  },
  "29": {
    "num": 29,
    "chapterNum": 7,
    "statutoryText": "29.(1) Any person aggrieved by an order or direction made by the Board under this Act may prefer an appeal before the Appellate Tribunal.\n(2)\tEvery appeal under sub-section (1) shall be filed within a period of sixty days from the date of receipt of the order or direction appealed against and it shall be in such form and manner and shall be accompanied by such fee as may be prescribed.\n(3)\tThe Appellate Tribunal may entertain an appeal after the expiry of the period specified in sub-section (2), if it is satisfied that there was sufficient cause for not preferring the appeal within that period.\n(4)\tOn receipt of an appeal under sub-section (1), the Appellate Tribunal may, after giving the parties to the appeal, an opportunity of being heard, pass such orders thereon as it thinks fit, confirming, modifying or setting aside the order appealed against.\n(5)\tThe Appellate Tribunal shall send a copy of every order made by it to the Board and to the parties to the appeal.\n(6)\tThe appeal filed before the Appellate Tribunal under sub-section (1) shall be dealt with by it as expeditiously as possible and endeavour shall be made by it to dispose of the appeal finally within six months from the date on which the appeal is presented to it.v\n(7)\tWhere any appeal under sub-section (6) could not be disposed of within the period of six months, the Appellate Tribunal shall record its reasons in writing for not disposing of the appeal within that period.\n(8)\tWithout prejudice to the provisions of section 14A and section 16 of the Telecom Regulatory Authority of India Act, 1997, the Appellate Tribunal shall deal with an appeal under this section in accordance with such procedure as may be prescribed.\n(9)\tWhere an appeal is filed against the orders of the Appellate Tribunal under this Act, the provisions of section 18 of the Telecom Regulatory Authority of India Act, 1997 shall apply.\n(10)\tIn respect of appeals filed under the provisions of this Act, the Appellate Tribunal shall, as far as practicable, function as a digital office, with the receipt of appeal, hearing and pronouncement of decisions in respect of the same being digital by design.\nApplicable DPDP Rule 2025\nRule 21: Appeal to Appellate Tribunal",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 21: Appeal to Appellate Tribunal"
    ]
  },
  "30": {
    "num": 30,
    "chapterNum": 7,
    "statutoryText": "30.(1) An order passed by the Appellate Tribunal under this Act shall be executable by it as a decree of civil court, and for this purpose, the Appellate Tribunal shall have all the powers of a civil court.\n(2) Notwithstanding anything contained in sub-section (1), the Appellate Tribunal may transmit any order made by it to a civil court having local jurisdiction and such civil court shall execute the order as if it were a decree made by that court.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "31": {
    "num": 31,
    "chapterNum": 7,
    "statutoryText": "31.If the Board is of the opinion that any complaint may be resolved by mediation, it may direct the parties concerned to attempt resolution of the dispute through such mediation by such mediator as the parties may mutually agree upon, or as provided for under any law for the time being in force in India.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "32": {
    "num": 32,
    "chapterNum": 7,
    "statutoryText": "32.(1) The Board may accept a voluntary undertaking in respect of any matter related to observance of the provisions of this Act from any person at any stage of a proceeding under section 28.\n(2)\tThe voluntary undertaking referred to in sub-section (1) may include an undertaking to take such action within such time as may be determined by the Board, or refrain from taking such action, and or publicising such undertaking.\n(3)\tThe Board may, after accepting the voluntary undertaking and with the consent of the person who gave the voluntary undertaking vary the terms included in the voluntary undertaking.\n(4)\tThe acceptance of the voluntary undertaking by the Board shall constitute a bar on proceedings under the provisions of this Act as regards the contents of the voluntary undertaking, except in cases covered by sub-section (5).\n(5)\tWhere a person fails to adhere to any term of the voluntary undertaking accepted by the Board, such breach shall be deemed to be breach of the provisions of this Act and the Board may, after giving such person an opportunity of being heard, proceed in accordance with the provisions of section 33.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "33": {
    "num": 33,
    "chapterNum": 8,
    "statutoryText": "33.1) If the Board determines on conclusion of an inquiry that breach of the provisions of this Act or the rules made thereunder by a person is significant, it may, after giving the person an opportunity of being heard, impose such monetary penalty specified in the Schedule.\n(2)\tWhile determining the amount of monetary penalty to be imposed under sub-section (1), the Board shall have regard to the following matters, namely:—\n(a)\tthe nature, gravity and duration of the breach;\n(b)\tthe type and nature of the personal data affected by the breach;\n(c)\trepetitive nature of the breach;\n(d)\twhether the person, as a result of the breach, has realised a gain or avoided any loss;\n(e)\twhether the person took any action to mitigate the effects and consequences of the breach, and the timeliness and effectiveness of such action;\n(f)\twhether the monetary penalty to be imposed is proportionate and effective, having regard to the need to secure observance of and deter breach of the provisions of this Act; and\n(g)\tthe likely impact of the imposition of the monetary penalty on the person.",
    "illustrations": [],
    "executiveSummary": "Section 33 + The Schedule create one of the world's strictest data protection penalty regimes .",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "34": {
    "num": 34,
    "chapterNum": 8,
    "statutoryText": "34.\tAll sums realised by way of penalties imposed by the Board under this Act, shall be credited to the Consolidated Fund of India.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "35": {
    "num": 35,
    "chapterNum": 9,
    "statutoryText": "35.\tNo suit, prosecution or other legal proceedings shall lie against the Central Government, the Board, its Chairperson and any Member, officer or employee thereof for anything which is done or intended to be done in good faith under the provisions of this Act or the rules made thereunder.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "36": {
    "num": 36,
    "chapterNum": 9,
    "statutoryText": "36.\tThe Central Government may, for the purposes of this Act, require the Board and any Data Fiduciary or intermediary to furnish such information as it may call for.\nApplicable DPDP Rule 2025\nRule 22: Calling for Information from Data Fiduciary or Intermediary",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": [
      "Rule 2025",
      "Rule 22: Calling for Information from Data Fiduciary or Intermediary"
    ]
  },
  "37": {
    "num": 37,
    "chapterNum": 9,
    "statutoryText": "37.\t(1) The Central Government or any of its officers specially authorised by it in this behalf may, upon receipt of a reference in writing from the Board that—\na)\tintimates the imposition of monetary penalty by the Board on a Data Fiduciary in two or more instances; and\nb)\tadvises, in the interests of the general public, the blocking for access by the public to any information generated, transmitted, received, stored or hosted, in any computer resource that enables such Data Fiduciary to carry on any activity relating to offering of goods or services to Data Principals within the territory of India,\nafter giving an opportunity of being heard to that Data Fiduciary, on being satisfied that it is necessary or expedient so to do, in the interests of the general public, for reasons to be recorded in writing, by order, direct any agency of the Central Government or any intermediary to block for access by the public or cause to be blocked for access by the public any such information.\n(2)\tEvery intermediary who receives a direction issued under sub-section (1) shall be bound to comply with the same.\n(3)\tFor the purposes of this section, the expressions “computer resource”, “information” and “intermediary” shall have the meanings respectively assigned to them in the Information Technology Act, 2000.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "38": {
    "num": 38,
    "chapterNum": 9,
    "statutoryText": "38.1) The provisions of this Act shall be in addition to and not in derogation of any other law for the time being in force.\n(2) In the event of any conflict between a provision of this Act and a provision of any other law for the time being in force, the provision of this Act shall prevail to the extent of such conflict.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "39": {
    "num": 39,
    "chapterNum": 9,
    "statutoryText": "39.\tNo civil court shall have the jurisdiction to entertain any suit or proceeding in respect of any matter for which the Board is empowered under the provisions of this Act and no injunction shall be granted by any court or other authority in respect of any action taken or to be taken in pursuance of any power under the provisions of this Act.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "40": {
    "num": 40,
    "chapterNum": 9,
    "statutoryText": "40.1) The Central Government may, by notification, and subject to the condition of previous publication, make rules not inconsistent with the provisions of this Act, to carry out the purposes of this Act.\n(2)\tIn particular and without prejudice to the generality of the foregoing power, such rules may provide for all or any of the following matters, namely:—\n(a)the manner in which the notice given by the Data Fiduciary to a Data Principal shall inform her, under sub-section (1) of section 5;\n(b)\tthe manner in which the notice given by the Data Fiduciary to a Data Principal shall inform her, under sub-section (2) of section 5;\n(c)\tthe manner of accountability and the obligations of Consent Manager under sub-section (8) of section 6;\n(d)\tthe manner of registration of Consent Manager and the conditions relating thereto, under sub-section (9) of section 6;\n(e)\tthe subsidy, benefit, service, certificate, licence or permit for the provision or issuance of which, personal data may be processed under clause (b) of section 7;\n(f)\tthe form and manner of intimation of personal data breach to the Board under sub-section (6) of section 8;\n(g)\tthe time period for the specified purpose to be deemed as no longer being served, under sub-section (8) of section 8;\n(h)\tthe manner of publishing the business contact information of a Data Protection Officer under sub-section (9) of section 8;\n(i)\tthe manner of obtaining verifiable consent under sub-section (1) of section 9;\n(j)\tthe classes of Data Fiduciaries, the purposes of processing of personal data of a child and the conditions relating thereto, under sub-section (4) of section 9;\n(k)\tthe other matters comprising the process of Data Protection Impact Assessment under sub-clause (i) of clause (c) of sub-section (2) of section 10;\n(l)\tthe other measures that the Significant Data Fiduciary shall undertake under sub-clause (iii) of clause (c) of sub-section (2) of section 10;\n(m)\tthe manner in which a Data Principal shall make a request to the Data Fiduciary to obtain information and any other information related to the personal data of such Data Principal and its processing, under sub-section (1) of section 11;\n(n)\tthe manner in which a Data Principal shall make a request to the Data Fiduciary for erasure of her personal data under sub-section (3) of section 12;\n(o)\tthe period within which the Data Fiduciary shall respond to any grievances under sub-section (2) of section 13;\n(p)\tthe manner of nomination of any other individual by the Data Principal under sub-section (1) of section 14;\n(q)\tthe standards for processing the personal data for exemption under clause (b) of sub-section (2) of section 17;\n(r)\tthe manner of appointment of the Chairperson and other Members of the Board under sub-section (2) of section 19;\n(s)\tthe salary, allowances and other terms and conditions of services of the Chairperson and other Members of the Board under sub-section (1) of section 20;\n(t)\tthe manner of authentication of orders, directions and instruments under sub-section (1) of section 23;\n(u)\tthe terms and conditions of appointment and service of officers and employees of the Board under section 24;\n(v)\tthe techno-legal measures to be adopted by the Board under sub-section (1) of section 28;\n(w)\tthe other matters under clause (d) of sub-section (7) of section 28;\n(x)\tthe form, manner and fee for filing an appeal under sub-section (2) of section 29;\n(y)\tthe procedure for dealing an appeal under sub-section (8) of section 29;\n(z)\tany other matter which is to be or may be prescribed or in respect of which provision is to be, or may be, made by rules.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "41": {
    "num": 41,
    "chapterNum": 9,
    "statutoryText": "41.\tEvery rule made and every notification issued under section 16 and section 42 of this Act shall be laid, as soon as may be after it is made, before each House of Parliament, while it is in session, for a total period of thirty days which may be comprised in one session or in two or more successive sessions, and if before the expiry of the session immediately following the session or the successive sessions aforesaid, both Houses agree in making any modification in the rule or notification or both Houses agree that the rule or notification should not be made or issued, the rule or notification shall thereafter have effect only in such modified form or be of no effect, as the case may be; so, however, that any such modification or annulment shall be without prejudice to the validity of anything previously done under that rule or notification",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "42": {
    "num": 42,
    "chapterNum": 9,
    "statutoryText": "42.1) The Central Government may, by notification, amend the Schedule, subject to the restriction that no such notification shall have the effect of increasing any penalty specified therein to more than twice of what was specified in it when this Act was originally enacted.\n(2) Any amendment notified under sub-section (1) shall have effect as if enacted in this Act and shall come into force on the date of the notification.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "43": {
    "num": 43,
    "chapterNum": 9,
    "statutoryText": "43.\t(1) If any difficulty arises in giving effect to the provisions of this Act, the Central Government may, by order published in the Official Gazette, make such provisions not inconsistent with the provisions of this Act as may appear to it to be necessary or expedient for removing the difficulty.\n(2)\tNo order as referred to in sub-section (1) shall be made after the expiry of three years from the date of commencement of this Act.\n(3)\tEvery order made under this section shall be laid, as soon as may be after it is made, before each House of Parliament.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  },
  "44": {
    "num": 44,
    "chapterNum": 9,
    "statutoryText": "44.(1) In section 14 of the Telecom Regulatory Authority of India Act, 1997, in clause (c), for sub-clauses (i) and (ii), the following sub-clauses shall be substituted, namely:—\n“(i) the Appellate Tribunal under the Information Technology Act, 2000;\n(ii)\tthe Appellate Tribunal under the Airports Economic Regulatory Authority of India Act, 2008; and\n(iii)\tthe Appellate Tribunal under the Digital Personal Data Protection Act, 2023.”.\n(2)\tThe Information Technology Act, 2000 shall be amended in the following manner, namely:—\n(a)\tsection 43A shall be omitted;\n(b)\tin section 81, in the proviso, after the words and figures “the Patents Act, 1970”, the words and figures “or the Digital Personal Data Protection Act, 2023” shall be inserted; and\n(c)\tin section 87, in sub-section (2), clause (ob) shall be omitted.\n(3)\tIn section 8 of the Right to Information Act, 2005, in sub-section (1), for clause (j), the following clause shall be substituted, namely:—\n“(j) information which relates to personal information;”.",
    "illustrations": [],
    "executiveSummary": "",
    "keyPrinciples": [],
    "complianceChecklist": [],
    "applicableRules": []
  }
};
