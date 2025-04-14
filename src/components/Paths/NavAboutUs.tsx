import React from 'react';
import HeaderEntry from "../HeaderEntry";
import {defaultPic} from "../../utils/constants";
import SecInfo from "../Sections/SecInfo";
import SecAuthority from "../Sections/SecAuthority";
import main1 from "../../assets/images/main1.jpg";
import main2 from "../../assets/images/main2.jpg";

const NavAboutUs = () => {
    return (
        <div>
            <HeaderEntry/>
            <SecInfo/>
            <section className="post-main px-1  clearfix">
                <div className="col-md-6 float-end mb-1 ms-1 zoomable about-lef">
                    <img className="w-100 rounded about-img-1"
                         src={main1 || defaultPic}
                         alt="Post"/>
                </div>
                <h1 className="site-title text-center ">Armenian Convent</h1>
                <hr/>
                <p className="ls-widest  about-text">The Armenian Convent in Jerusalem is a significant religious
                    and cultural
                    site. Located on the southwestern corner of St. James Cathedral, it includes various buildings and
                    institutions. The Patriarch's residence and administrative offices are accessible via a staircase
                    from the cathedral's courtyard. The convent's printing press, established in 1833, publishes
                    Armenian religious and liturgical books and the official bimonthly magazine Sion.
                    The Gulbenkian Library, founded in 1929, houses 50,000 volumes, including Armenian texts and rare
                    old books. The Theological Seminary, established in 1843, trains future priests and accommodates
                    over 50 seminarians. The Patriarchate has also founded various educational institutions, including
                    St. Targmantchats School, which serves over 300 Armenian students.
                    The Convent of St. Archangels, or Deir-el-Zeituneh, is a historic site dating back to the 4th
                    century. It is named after a tree believed to have been the one to which Christ was tied before his
                    trial. The current church, built in the 12th century and restored in 1286, features Khatchkars
                    (Armenian crosses) on its walls. The convent also houses the Armenian Sisters of the monastery.
                </p>
            </section>
            <section className="post-main px-1 bclearfix">
                <div className="float-start w-50  mb-1 me-3 zoomable ">
                    <img className="w-100 rounded about-img-1"
                         src={main2 || defaultPic}
                         alt="Post"/>
                </div>
                <p className="ls-widest  about-text">
                    In recent years the Armenian Museum underwent a complete renovation. Housed in a pilgrims hostel
                    turned priest seminary turned orphanage turned museum (all that in a century and a half), the museum
                    gives an insight into the history of the Armenian people and the Armenians in Jerusalem.

                    The Helen and Edward Mardigian Armenian Museum in Jerusalem is located inside the old city on the
                    Armenian Convent Street. When you enter Jaffa gate, follow the street that turns south (right) and,
                    after about 5 minutes walk, you’ll find the museum on your left side opposite the parking lot.
                    The history of the Armenian people spans thousands of years, beginning with their ancestral figure,
                    Hayk, and the founding of the country of Hayastan, according to legend. The Armenians are believed
                    to have descended from Thracophrygian populations who settled in the region of Urartu around the
                    13th century BCE. The Armenians first appeared in historical records around 600 BCE, when their
                    kingdom of Van fell to invading forces. Over time, Armenia faced numerous invasions, including by
                    the Medes, Persians, and Greeks. It was Hellenized by Alexander the Great in 331 BCE and later
                    became part of the Seleucid Kingdom.
                    Armenia reached its peak during the reign of Tigranes the Great (95-55 BCE), but eventually fell to
                    the Romans. The Arsacid dynasty ruled Armenia from 53-430 CE, and during this period, Armenia
                    converted to Christianity and developed its unique alphabet. After facing invasions from the
                    Sassanian Persians, the Armenians fought to preserve their identity, notably at the Battle of
                    Avarayr in 451 CE. In the 7th century, Arabs invaded Armenia, and the region later experienced its
                    Golden Age (952-1064), with the city of Ani becoming a cultural and political hub.
                    Armenians later established Lesser Armenia in Cilicia, which was influenced by the Crusades and
                    ruled by Western powers. The region eventually fell to the Turks in 1375. Greater Armenia was also
                    invaded by the Mongols and Turks, with the Armenians forced to move to Persia in the early 17th
                    century. By the 18th century, Russia took control of eastern Armenia, and many Armenians relocated
                    to the Russian Empire.
                    The 19th century saw a resurgence of Armenian nationalism, but the promises of autonomy by Ottoman
                    rulers led to the massacres of 1894-1896. The Armenian Genocide (1915-1918) during World War I saw
                    the deaths of one million Armenians, with survivors fleeing to various countries. In 1918, Armenians
                    hoped for an independent republic but were incorporated into the Soviet Union by 1920. Since 1946,
                    many Armenians have returned to their homeland, and today, approximately five million Armenians live
                    worldwide, with large communities in Russia, the Near East, France, and the United States.

                </p>
            </section>
            <section className="post-main px-1 bclearfix">
                {/* Image Section */}
                <div className="float-end w-50  mb-1 ms-3 zoomable ">
                    <img className="w-100 rounded about-img-1"
                         src={defaultPic}
                         alt="Post"/>
                </div>
                <p className="ls-widest  about-text">
                    The history of the Armenian people spans thousands of years, beginning with their ancestral figure,
                    Hayk, and the founding of the country of Hayastan, according to legend. The Armenians are believed
                    to have descended from Thracophrygian populations who settled in the region of Urartu around the
                    13th century BCE. The Armenians first appeared in historical records around 600 BCE, when their
                    kingdom of Van fell to invading forces. Over time, Armenia faced numerous invasions, including by
                    the Medes, Persians, and Greeks. It was Hellenized by Alexander the Great in 331 BCE and later
                    became part of the Seleucid Kingdom.
                    Armenia reached its peak during the reign of Tigranes the Great (95-55 BCE), but eventually fell to
                    the Romans. The Arsacid dynasty ruled Armenia from 53-430 CE, and during this period, Armenia
                    converted to Christianity and developed its unique alphabet. After facing invasions from the
                    Sassanian Persians, the Armenians fought to preserve their identity, notably at the Battle of
                    Avarayr in 451 CE. In the 7th century, Arabs invaded Armenia, and the region later experienced its
                    Golden Age (952-1064), with the city of Ani becoming a cultural and political hub.
                    Armenians later established Lesser Armenia in Cilicia, which was influenced by the Crusades and
                    ruled by Western powers. The region eventually fell to the Turks in 1375. Greater Armenia was also
                    invaded by the Mongols and Turks, with the Armenians forced to move to Persia in the early 17th
                    century. By the 18th century, Russia took control of eastern Armenia, and many Armenians relocated
                    to the Russian Empire.
                    The 19th century saw a resurgence of Armenian nationalism, but the promises of autonomy by Ottoman
                    rulers led to the massacres of 1894-1896. The Armenian Genocide (1915-1918) during World War I saw
                    the deaths of one million Armenians, with survivors fleeing to various countries. In 1918, Armenians
                    hoped for an independent republic but were incorporated into the Soviet Union by 1920. Since 1946,
                    many Armenians have returned to their homeland, and today, approximately five million Armenians live
                    worldwide, with large communities in Russia, the Near East, France, and the United States.

                </p>
                <hr/>
            </section>
            <SecAuthority/>
        </div>
    );
};

export default NavAboutUs;
