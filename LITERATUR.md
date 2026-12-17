# Literature

Sources for the related work and for the decisions in `DECISIONS.md`, ordered by topic. Each source has its full reference, its purpose and a BibTeX entry. The details were cross-checked by web search (as of 2026-08-25, additions on 2026-10-16, 2026-10-17, 2026-10-18, 2026-11-03, 2026-11-04, 2026-11-07, 2026-11-09 and 2026-11-16). The BibTeX entries follow the recommendations of the HagenbergThesis template for biblatex (`date`, `journaltitle`, `urldate`, `langid`, online sources as `@online`, no ISBN) and can be copied unchanged into the `.bib` file of the thesis. On 2026-10-17, all records with a DOI were confirmed through Crossref, books without a DOI through Open Library or the publisher. On 2026-11-03, all entries with a DOI were compared with Crossref again, the RFCs with the RFC Editor, and all addresses were accessed. Open points are marked with **CHECK BY HAND.**, and the list is directly below. Online sources carry their access date. Summaries of content are based on abstracts and catalog records unless an entry says "per full text". The thesis cites only what the author has read.

**Adding sources.** A source is added only after its existence and metadata (authors, title, year, venue, volume, pages, DOI) are confirmed through Crossref, arXiv, Open Library, rfc-editor.org or the publisher's page. The entry names the claim the source supports in the thesis. Whether the source actually contains that claim is checked in the original before citing it. Unconfirmed details are not adopted. New sources go into this file and into `references.bib`.

## To check by hand (as of 2026-11-30)

The author checks these points in the original before they appear in the text. Each source concerned carries the note **CHECK BY HAND**, or a **Note for writing** where only the wording in the text remains open.

**Still open.** No source. Hollander, Wolfe & Chicken was replaced on 2026-11-16 (see below).

**Only for writing:**

- [ ] **Georges et al. (2007).** Word the transfer of the warm-up passages to PHP and Node.js as a conclusion of this thesis. The fixed number of five warm-up runs is a decision of this thesis.
- [ ] **Dean & Barroso (2013).** The transfer to server push on a single Raspberry Pi is a conclusion of this thesis.
- [x] **Felter et al. (2015).** No longer cited since 2026-12-16 (see the entry).
- [ ] **Hodges & Lehmann (1963) and NIST.** Neither source supports the term "pseudo-median" or the statement that median and pseudo-median can differ in sign. Write only that without symmetry a significant result is no direct statement about the median. Cite NIST as the source of its summary, not Conover. The order within a pair alternates in the second run and is not randomised, so p. 607 of Hodges & Lehmann does not apply directly. The possible serial dependence of the paired runs remains a limitation of this thesis.

**Checked on 2026-11-30:**

- [x] **Review of Chapters 2 to 5.** Fowler (2017), RFC 6202, RFC 6455 (Sections 4, 5 and 7.2.3), RFC 9110, MDN EventSource, Apache MPM event, the pattern pages of Hohpe & Woolf, the abstract of Lauer & Needham and the PHP manual on FPM ("a primary PHP FastCGI implementation"). The checked passages are recorded in the entries.
- [x] **Tilkov & Vinoski (2010), Lazzari & Farias (2023), Laigner et al. (2026), Woodside (2021).** Previously recorded only through the abstract, now checked in the full text, see the entries. The author order of Lazzari & Farias was corrected.

**Checked on 2026-11-16:**

- [x] **Hodges & Lehmann (1963).** Checked by the author in the original PDF and cross-checked independently. p. 603, pp. 606–607 and p. 607, see the entry. Byline "J. L. Hodges, Jr." checked on the title page.
- [x] **NIST, Dataplot Reference Manual, "Signed Rank Test".** Online text checked, see the entry. Together with Hodges & Lehmann it replaces Hollander, Wolfe & Chicken, whose Chapter 3 was not accessible.

**Checked by the author on 2026-11-15:**

- [x] **Appelqvist & Örnmyr (2017).** Page references checked in the original PDF, two statements corrected (runs with and without a requested garbage collection, CPU as a mean and not a maximum).
- [x] **Arcuri & Briand (2014).** Checked in the authors' version, the Wiley page numbers are not confirmed. Be prepared for the question "why not A12?". For the same direction of comparison, and with A12 counting ties as half, δ = 2·A12 − 1.
- [x] **Dean & Barroso (2013).** Checked in the journal version, pp. 74–75.
- [x] **Felter et al. (2015).** Abstract and the longer IBM research report checked, the two-page IEEE text itself was not seen.
- [x] **Van de Vyvere et al. (2020).** Content confirmed in the authors' web version. The Springer page numbers were not available, so the paper is cited without page numbers.
- [x] **Widrow & Kollár (2008).** Chapter 5, Section 5.6, pp. 107–108, with the condition stated in the entry.
- [x] **Cabane & Farias (2024).** Read in the authors' version and not adopted, see "Checked and not adopted".

**Before submission:**

- [ ] **Online sources.** Access them once more and update `urldate`. Documentation changes, and the addresses of Laravel and Mercure have already moved since the first access.
- [ ] **Proposals.** Resolve the section "Proposals, not read yet" after reading. Whatever is not cited does not appear in the bibliography anyway.

**Confirmed on 2026-11-09.** The author checked Pariag et al. (2007), Kalibera & Jones (2013) and Romano et al. (2006) in the original PDF. The list of authors of Pariag et al. was corrected, see that entry. The author also checked Bigestans (2014) in the original PDF and on the DiVA record, and the places of rules 5 to 8 of Hoefler & Belli (2015) in the ACM PDF.

**Completed on 2026-11-09.** The search in IEEE Xplore, the ACM Digital Library and Google Scholar and the citation tracking of seven key works are documented. They are limited as stated below the research gap. Lei et al. (2014), Chaniotis et al. (2015), Van de Vyvere et al. (2020) and Murley et al. (2021) were checked in the full text.

**Confirmed on 2026-11-07.** The author checked Hoefler & Belli (2015, rules 5 to 8), the warm-up passages of Georges et al. (2007) and RFC 5905 (Section 1, p. 4) in the original. The sections of the cgroup v2 documentation and of the Node.js event loop page were confirmed online. Crossref lists the pages of Hoefler & Belli as 1-12 without an article number, see that entry.

**Already confirmed on 2026-11-03.** Crossref metadata of all entries with a DOI, status of all RFCs (none is obsoleted), abstract of Murley et al. (2021), abstract of von Behren et al. (2003), the limit of six connections at MDN, the support periods at php.net, `block_for` in the Laravel documentation and Section 9.2 of the WHATWG standard.

---

## Related work

### Classification and research gap (draft)

The related work falls into five lines:

1. **Concurrency models of servers.** One process or thread per connection versus event-driven processing (Lauer & Needham 1979, Welsh et al. 2001, von Behren et al. 2003, Pariag et al. 2007). These works provide the theoretical basis for comparing PHP-FPM (one worker per connection) and Node.js (event loop). They study web servers with short requests, not long-lived push connections.
2. **PHP versus Node.js.** Several of the screened comparisons measure short-lived HTTP requests (Lei, Ma & Tan 2014, Mufid et al. 2024), including PHP-FPM stacks on one test server with up to 30,000 concurrent connections (Chaniotis et al. 2015). Node.js is described as an event-driven platform for I/O-heavy applications (Tilkov & Vinoski 2010). Comparisons in real-time settings also exist. A non-peer-reviewed developer report with public result files measures event-loop PHP libraries and Node.js for SSE and WebSocket with up to 100 browser clients (Van Berkel & Ali 2021). A preliminary test in an IoT system compares a publish-subscribe model in Node.js with a request-response model in PHP, and language, communication model and software stack change together (Thirunavukkarasu et al. 2018).
3. **PHP real-time servers.** Workerman, Ratchet and Swoole prototypes have been load-tested against each other on one virtual core and 2 GB of memory, without a Node.js variant and without SSE (Tsindeliani et al. 2022).
4. **Event-driven architecture.** Terms and patterns (Fowler 2017, Hohpe & Woolf 2003), effects on modularity (Lazzari & Farias 2023), challenges in monitoring and debugging (Laigner et al. 2026), performance models (Woodside 2021). These works consider communication between services, not delivery to many permanently connected clients. Cabane & Farias (2024) was read on 2026-11-15 and not adopted, see the entry under "Checked and not adopted".
5. **Real time on the web.** In a crawl of May 2020, WebSocket was observed on 6.3% of the websites and SSE on 0.05%, and polling remained more common according to the authors (Murley et al. 2021). SSE and WebSocket have been compared directly in peer-reviewed work and in theses. On Java servlet containers, Słodziak & Nowak (2016) report similar server-to-client transmission times. On Node.js, Appelqvist & Örnmyr (2017) find very similar results with 100 clients, and Bigestans (2014) and Fladvad & Khans (2021) compare WebSocket with SSE combined with client-to-server HTTP requests. SSE has been measured against polling with up to 25,000 clients on Node.js (Van de Vyvere et al. 2020).

**Gap (draft, searches of 2026-11-08).** In documented searches of IEEE Xplore, the ACM Digital Library and Google Scholar, complemented by forward and backward citation tracking of seven key works and based on the titles, abstracts and bibliographic data of the screened records and on the full texts of selected candidates rather than on all hits or full texts, no study was identified that measures PHP-FPM with one worker per open SSE connection, event-loop PHP WebSocket servers and Node.js for server push over long-lived connections under the same explicit CPU and memory limits per variant, including framework and queue variants and using planned pairwise contrasts, paired runs and an analysis plan fixed before data collection. This does not show that no such study exists. Because the transport is tied to the execution model in PHP and the queue was studied only in framework-based SSE variants, these contrasts are not independent effects of language, framework, transport and queue.

**Limits of the search.** 2,018 displayed ACM positions and the papers inside 171 proceedings volumes were not screened. Mostly titles and abstracts were read. Citation tracking went one level deep, and no forward citations could be determined for Van Berkel & Ali (2021). DiVA and BASE were not searched specifically.

### Lauer & Needham (1979), duality of the message and procedure models

Hugh C. Lauer, Roger M. Needham. "On the Duality of Operating System Structures." *ACM SIGOPS Operating Systems Review*, 13(2), 3–19, 1979 (first presented in 1978). DOI 10.1145/850657.850658 (confirmed through Crossref on 2026-10-17).

**Content (per summaries).** Operating systems can be divided into message-oriented systems (few processes, explicit message exchange) and procedure-oriented systems. The two models are duals of each other, and neither is fundamentally superior.

**Relevance.** Theoretical starting point of the "threads versus events" debate, in which the comparison of PHP-FPM and Node.js is placed.

**Checked by the author on 2026-11-30** in the abstract on the ACM Digital Library. Operating system designs fall roughly into a message-oriented and a procedure-oriented category, the two are duals of each other, and neither model is inherently preferable. The full text was not read, so the thesis cites only these statements (Section 2.5).

**Not cited since 2026-12-02.** The section on concurrency models was shortened to the two models, so the positions on their relation no longer appear in the thesis.

```bibtex
@article{lauer1979duality,
  author       = {Lauer, Hugh C. and Needham, Roger M.},
  title        = {On the Duality of Operating System Structures},
  journaltitle = {ACM SIGOPS Operating Systems Review},
  volume       = {13},
  number       = {2},
  pages        = {3--19},
  date         = {1979},
  doi          = {10.1145/850657.850658},
  langid       = {english}
}
```

### Welsh, Culler & Brewer (2001), SEDA

Matt Welsh, David Culler, Eric Brewer. "SEDA: An Architecture for Well-Conditioned, Scalable Internet Services." In *Proceedings of the 18th ACM Symposium on Operating Systems Principles (SOSP)*, 230–243, 2001. DOI 10.1145/502034.502057.

**Content.** Architecture for internet services under high concurrency that splits requests into event-driven stages with queues.

**Relevance.** Event and queue model as a basis for event-driven servers and for the queue axis of the thesis.

**Not cited since 2026-12-02.** The section on concurrency models was shortened to the two models, so the positions on their relation no longer appear in the thesis.

```bibtex
@inproceedings{welsh2001seda,
  author    = {Welsh, Matt and Culler, David and Brewer, Eric},
  title     = {{SEDA}: An Architecture for Well-Conditioned, Scalable Internet Services},
  booktitle = {Proceedings of the 18th ACM Symposium on Operating Systems Principles (SOSP)},
  pages     = {230--243},
  date      = {2001},
  doi       = {10.1145/502034.502057},
  langid    = {english}
}
```

### von Behren, Condit & Brewer (2003), counterposition to event-driven servers

Rob von Behren, Jeremy Condit, Eric Brewer. "Why Events Are A Bad Idea (for High-Concurrency Servers)." In *Proceedings of HotOS IX*, USENIX, 2003.

**Content (per abstract).** Under high concurrency, threads can match events and lead to simpler code. The weaknesses of threads lie in individual implementations, not in the model.

**Relevance.** Counterposition that keeps the discussion from hastily generalizing the result to "events are fundamentally better".

**Not cited since 2026-12-02.** The section on concurrency models was shortened to the two models, so the positions on their relation no longer appear in the thesis.

```bibtex
@inproceedings{vonbehren2003events,
  author    = {von Behren, Rob and Condit, Jeremy and Brewer, Eric},
  title     = {Why Events Are A Bad Idea (for High-Concurrency Servers)},
  booktitle = {Proceedings of the 9th Workshop on Hot Topics in Operating Systems (HotOS IX)},
  publisher = {USENIX},
  date      = {2003},
  langid    = {english}
}
```

### Pariag et al. (2007), comparison of web server architectures

David Pariag, Tim Brecht, Ashif Harji, Peter Buhr, Amol Shukla. "Comparing the Performance of Web Server Architectures." In *Proceedings of EuroSys 2007*, 231–243, 2007. DOI 10.1145/1272996.1273021 (DOI and pages confirmed through Crossref on 2026-10-17).

**Authors.** The title page names five authors. Crossref also lists David R. Cheriton as a sixth author, but that name belongs to the affiliation, David R. Cheriton School of Computer Science.

**Content (full text, PDF pages).** Compares an event-driven server (µserver), a thread-per-connection server (Knot) and a pipeline server (WatPipe) after extensive tuning. On the workload of the study, µserver and WatPipe provide about 18% better throughput than Knot according to the abstract (p. 1). The conclusions say up to 18% compared with the best implementation and tuning of Knot (p. 12). In the results, `userver-shared-nb` is 18% above the best Knot server, `knot-b`, at 15,000 requests per second (p. 10). The figures apply to this workload and configuration.

**Relevance.** Empirical comparison of the concurrency models under controlled conditions, but for short HTTP requests instead of long-lived push connections.

**Checked by the author on 2026-11-09** in the [PDF copy on the course page of Tim Brecht](https://cs.uwaterloo.ca/~brecht/courses/epfl/Possible-Readings/web/eurosys-2007.pdf). This covers the authors, the figures above and their limitation to the workload of the study. The copy shows no printed page numbers, so the places are given as PDF pages.

```bibtex
@inproceedings{pariag2007comparing,
  author    = {Pariag, David and Brecht, Tim and Harji, Ashif and Buhr, Peter and Shukla, Amol},
  title     = {Comparing the Performance of Web Server Architectures},
  booktitle = {Proceedings of the 2nd ACM SIGOPS/EuroSys European Conference on Computer Systems},
  pages     = {231--243},
  date      = {2007},
  doi       = {10.1145/1272996.1273021},
  langid    = {english}
}
```

### Tilkov & Vinoski (2010), Node.js

Stefan Tilkov, Steve Vinoski. "Node.js: Using JavaScript to Build High-Performance Network Programs." *IEEE Internet Computing*, 14(6), 80–83, 2010. DOI 10.1109/MIC.2010.145 (confirmed through Crossref on 2026-10-17).

**Content (per abstract).** Node.js as a platform for concurrent network programs with asynchronous I/O and an event-driven model instead of multithreading.

**Relevance.** Places Node.js as a representative of the event-driven model.

**Checked on 2026-11-30 in the full text.** Copy on the website of Steve Vinoski (https://steve.vinoski.net/pdf/IC-Node.js.pdf). The article is a column of the series "The Functional Web" and no research paper with measurements. A Node process does not rely on multithreading but on asynchronous I/O and runs single-threaded while serving many clients concurrently (pp. 80–82). Asynchronous interaction is the rule for all I/O (p. 81). A process never executes its business logic in parallel, several cores are used through several processes (p. 82). The column does not state that long computations block the event loop, that statement rests on `nodejs-dont-block`. Without measurements the column carries the description of the execution model and no performance claim.

```bibtex
@article{tilkov2010nodejs,
  author       = {Tilkov, Stefan and Vinoski, Steve},
  title        = {Node.js: Using {JavaScript} to Build High-Performance Network Programs},
  journaltitle = {IEEE Internet Computing},
  volume       = {14},
  number       = {6},
  pages        = {80--83},
  date         = {2010},
  doi          = {10.1109/MIC.2010.145},
  langid       = {english}
}
```

### Lei, Ma & Tan (2014), PHP, Python and Node.js compared

Kai Lei, Yining Ma, Zhi Tan. "Performance Comparison and Evaluation of Web Development Technologies in PHP, Python, and Node.js." In *Proceedings of the 2014 IEEE 17th International Conference on Computational Science and Engineering (CSE)*, 661–668, 2014. DOI 10.1109/CSE.2014.142 (confirmed through Crossref on 2026-11-03).

**Content (per full text).** PHP 5.5.12 on Apache 2.4.9 in prefork mode, Python 2.7 with WebPy and Node.js 0.10 with Express on one server with an Intel i3 and 4 GB of memory (pp. 662–663). ApacheBench sends 10,000 requests at 10 to 1,000 users for Hello World, Fibonacci and a database query. LoadRunner simulates login and encryption with up to 500 virtual users (p. 663). After three control runs for PHP, one run per comparison is evaluated (p. 663). There is no statistical test. According to the authors, Node.js performs much better than PHP at high concurrency (p. 667).

**Relevance and distinction.** A direct predecessor of the language comparison with short HTTP requests. It measures no server push, uses no PHP-FPM and states no CPU or memory limits per variant. The general statements of the authors about PHP are not adopted. For Fibonacci(10), the text reports a higher peak for PHP than for Node.js and still rates Node.js as better (p. 664).

**Not cited since 2026-12-02.** Section 3.3 was shortened to the nearest prior work, so this comparison with short HTTP requests no longer appears in the thesis.

```bibtex
@inproceedings{lei2014performance,
  author    = {Lei, Kai and Ma, Yining and Tan, Zhi},
  title     = {Performance Comparison and Evaluation of Web Development Technologies in {PHP}, {Python}, and {Node.js}},
  booktitle = {2014 IEEE 17th International Conference on Computational Science and Engineering (CSE)},
  pages     = {661--668},
  date      = {2014},
  doi       = {10.1109/CSE.2014.142},
  langid    = {english}
}
```

### Murley et al. (2021), adoption of WebSockets

Paul Murley, Zane Ma, Joshua Mason, Michael Bailey, Amin Kharraz. "WebSocket Adoption and the Landscape of the Real-Time Web." In *Proceedings of the Web Conference 2021 (WWW '21)*, 1192–1203, 2021. DOI 10.1145/3442381.3450063.

**Content (per full text, PDF pages).** Crawl of the Tranco top 1 million from 8 to 11 May 2020 with 60 s per website and 88.1% of the websites reached (p. 3). WebSocket was found on 55,805 websites, which is 6.3% (p. 4). SSE was found on 0.05% of the top million and 0.4% of the top thousand (p. 4). Polling was examined in a separate sample of 4,000 websites with one hour per website and found on 14.8% of them, long polling on a single website (pp. 3–4). According to the authors, polling remains more common than WebSocket (p. 1). Recommended security practices are often not followed.

**Relevance and distinction.** Places the relevance of real-time communication on the web. It reports adoption in 2020 and no performance values. The shares for polling and WebSocket come from different samples and are not directly comparable.

**Not cited since 2026-12-02.** Section 3.2 was shortened to the direct comparisons of SSE and WebSocket, so the figures on adoption no longer appear in the thesis.

```bibtex
@inproceedings{murley2021websocket,
  author    = {Murley, Paul and Ma, Zane and Mason, Joshua and Bailey, Michael and Kharraz, Amin},
  title     = {{WebSocket} Adoption and the Landscape of the Real-Time Web},
  booktitle = {Proceedings of the Web Conference 2021 (WWW '21)},
  pages     = {1192--1203},
  date      = {2021},
  doi       = {10.1145/3442381.3450063},
  langid    = {english}
}
```

### Słodziak & Nowak (2016), XHR, SSE and WebSocket compared

Wojciech Słodziak, Ziemowit Nowak. "Performance Analysis of Web Systems Based on XMLHttpRequest, Server-Sent Events and WebSocket." In *Information Systems Architecture and Technology, Proceedings of ISAT 2015, Part II*, Advances in Intelligent Systems and Computing 430, 71–83, Springer, 2016. DOI 10.1007/978-3-319-28561-0_6 (confirmed through Crossref on 2026-11-09). According to the preface of the volume, each paper was reviewed by at least two reviewers.

**Content (per full text).** Java servlets on Apache Tomcat and GlassFish (pp. 74–75), four browsers, one server and one client computer, LAN and WAN, 1,000 messages per sequence (p. 76). From server to client, SSE and WebSocket perform similarly according to the summary (p. 82). Over WAN, SSE on Tomcat becomes much slower above 7,500 bytes (p. 78). In bidirectional use, the authors name WebSocket as the fastest (p. 82). The authors state that the server-to-client measurements were disrupted because the server was too weak for large random messages (p. 81).

**Relevance and distinction.** Peer-reviewed direct comparison of SSE and WebSocket. Tests with many concurrent connections, the number of repetitions and statistical tests are not documented. It covers neither PHP nor Node.js. 1,000 messages are not 1,000 clients. In Fig. 8, SSE with XHR lies below WebSocket for most sizes in the LAN with Firefox, so the summary does not hold for every combination.

```bibtex
@inproceedings{slodziak2016performance,
  author    = {S{\l}odziak, Wojciech and Nowak, Ziemowit},
  editor    = {Grzech, Adam and Borzemski, Leszek and {\'S}wi{\k{a}}tek, Jerzy and Wilimowska, Zofia},
  title     = {Performance Analysis of Web Systems Based on {XMLHttpRequest}, {Server-Sent Events} and {WebSocket}},
  booktitle = {Information Systems Architecture and Technology: Proceedings of 36th International Conference on Information Systems Architecture and Technology -- ISAT 2015 -- Part II},
  series    = {Advances in Intelligent Systems and Computing},
  volume    = {430},
  publisher = {Springer},
  pages     = {71--83},
  date      = {2016},
  doi       = {10.1007/978-3-319-28561-0_6},
  langid    = {english}
}
```

### Appelqvist & Örnmyr (2017), SSE and WebSocket on Node.js

Bachelor's thesis in software engineering, Blekinge Institute of Technology, urn:nbn:se:bth-14497.

**Content (checked by the author on 2026-11-15 in the original PDF, printed page numbers).** Four servers in Node.js, `http` for XHR polling, long polling and SSE, `ws` for WebSocket (p. 17). 100 simultaneous clients as Firefox tabs (pp. 18, 22), the load of the browsers is a methodological limitation. Three test configurations of 40 to 60 minutes each, each run twice, once with and once without a requested garbage collection, so the two runs are not identical repetitions (p. 22). Measured are CPU, memory, network traffic, sent messages per second and TCP connections. Latency is not measured, because according to the authors the response times of the four techniques are not directly comparable (p. 16). SSE and WebSocket perform similarly in the setup studied (pp. 40–42), which does not show a general equivalence.

**Relevance and distinction.** Direct comparison of SSE and WebSocket over long-lived connections, with little load (mean CPU of XHR polling 4.23 % in test 1, p. 25, and 4.11 % in test 2, p. 32), only on Node.js and without a statistical test.

```bibtex
@thesis{appelqvist2017performance,
  author      = {Appelqvist, Rasmus and {\"O}rnmyr, Oliver},
  title       = {Performance Comparison of {XHR} Polling, Long Polling, Server Sent Events and {WebSockets}},
  type        = {Bachelor's thesis},
  institution = {Blekinge Institute of Technology},
  date        = {2017},
  url         = {http://urn.kb.se/resolve?urn=urn:nbn:se:bth-14497},
  urldate     = {2026-11-03},
  langid      = {english}
}
```

### Bigestans (2014), WebSocket, SSE with Ajax and short polling

Elof Bigestans. *Real-Time Full Duplex Communication over the Web: A Performance Comparison between Different Web Technologies*. Bachelor's thesis, 2014.

**Content (per full text, PDF pages).** Three chat applications on Node.js with Express, one each with WebSocket, SSE with Ajax POST for the return path, and short polling (pp. 12, 20, 41). 100 messages per measurement on the local machine, in a LAN and over 4G, three rounds for LAN and 4G (pp. 13, 14, 35, 37). Mean latency of WebSocket is 4 ms locally, 7, 7 and 15 ms in the LAN and 65, 53 and 67 ms over 4G. For SSE with Ajax it is 7 ms locally, 119, 106 and 30 ms in the LAN and 239, 182 and 247 ms over 4G (pp. 39–40).

**Relevance and distinction.** The values apply to a bidirectional chat with HTTP POST and not to pure server push. The author considers SSE possibly better suited for pure server push and names CPU load as not examined (p. 43). It covers no PHP and no queue.

**Type of thesis.** The title page reads "Examensarbete inom huvudområdet datalogi", "Grundnivå" and "30 Högskolepoäng", spring term 2014, and does not use the word bachelor. "Bachelor's thesis" follows a Swedish catalog that lists it as "Kandidat-uppsats".

**Checked by the author on 2026-11-09** in the original PDF and on the DiVA record. The PDF covers the author, the title, the type as printed and the term. The DiVA record gives the institution (University of Skövde, School of Informatics) and the URN `urn:nbn:se:his:diva-9618`.

```bibtex
@thesis{bigestans2014realtime,
  author      = {Bigestans, Elof},
  title       = {Real-Time Full Duplex Communication over the Web: A Performance Comparison between Different Web Technologies},
  type        = {Bachelor's thesis},
  institution = {University of Sk{\"o}vde},
  date        = {2014},
  url         = {https://his.diva-portal.org/smash/get/diva2%3A730563/FULLTEXT01.pdf},
  urldate     = {2026-11-08},
  langid      = {english}
}
```

### Fladvad & Khans (2021), SSE with XHR over HTTP/2 versus WebSocket

Anton Fladvad, Anders Khans. *Real-Time Synchronization of Multi-Window Web-Applications: Combining SSE & XHR over HTTP/2 as an Alternative to WebSockets*. Bachelor's thesis, Dalarna University, 2021.

**Content (per full text, PDF pages).** Two variants of one collaborative editor on Node.js with Koa, one with `koa-websocket`, one with SSE and XHR over HTTP/2 (pp. 16–17), and SSE with XHR over HTTP/1.1 in addition (p. 19). 200 automated keystrokes in a LAN (p. 18). Mean transmission times are 198.45 ms for SSE over HTTP/1.1, 79.889 ms for SSE over HTTP/2 and 88.171 ms for WebSocket (p. 20, Table 1).

**Relevance and distinction.** Measures bidirectional synchronization and not pure server push. CPU and memory were not collected and the number of clients is small according to the authors (pp. 22–23). There is no measure of spread and no statistical test, so the difference of about 8 ms is not secured.

```bibtex
@thesis{fladvad2021realtime,
  author      = {Fladvad, Anton and Khans, Anders},
  title       = {Real-Time Synchronization of Multi-Window Web-Applications: Combining {SSE} \& {XHR} over {HTTP/2} as an Alternative to {WebSockets}},
  type        = {Bachelor's thesis},
  institution = {Dalarna University},
  date        = {2021-06-08},
  url         = {https://www.diva-portal.org/smash/get/diva2%3A1577339/FULLTEXT01.pdf},
  urldate     = {2026-11-08},
  langid      = {english}
}
```

### Van de Vyvere, Colpaert & Verborgh (2020), polling versus SSE

Brecht Van de Vyvere, Pieter Colpaert, Ruben Verborgh. "Comparing a Polling and Push-Based Approach for Live Open Data Interfaces." In *Web Engineering (ICWE 2020)*, Lecture Notes in Computer Science, 87–101, Springer, 2020. DOI 10.1007/978-3-030-50578-3_7.

**Content (checked by the author on 2026-11-15 in the authors' web version).** The Springer page numbers were not available, so the paper is cited without page numbers. Page numbers of the web version are not transferred to the Springer edition. A JSON update of 5.2 kB every 5 s, polling with a pause of 500 ms after the previous response (section Evaluation design). Node.js with Express on one event-loop thread, nginx with one worker and an optional cache (Evaluation design). 200 CloudLab machines for the clients (Experiment setup). Polling without nginx still works at around 2,000 clients, degrades above that and no longer succeeds above 5,000 clients (Scalability). With the nginx cache, polling reaches 8,000 clients and SSE 25,000 in the tested setup. SSE uses less CPU but more memory per open connection. A pause of 1 ms per 1,000 SSE clients was needed to avoid problems when sending to many clients.

**Relevance and distinction.** The closest study on scaling SSE. It does not compare SSE with WebSocket or PHP with Node.js. No limits per variant are stated, a clear number of independent repetitions and statistical tests are missing. 25,000 is not a general limit. It also fits Lokato, which distributes by polling every 500 ms (DECISIONS.md 5.4).

```bibtex
@inproceedings{vandevyvere2020polling,
  author    = {Van de Vyvere, Brecht and Colpaert, Pieter and Verborgh, Ruben},
  title     = {Comparing a Polling and Push-Based Approach for Live Open Data Interfaces},
  booktitle = {Web Engineering (ICWE 2020)},
  series    = {Lecture Notes in Computer Science},
  publisher = {Springer},
  pages     = {87--101},
  date      = {2020},
  doi       = {10.1007/978-3-030-50578-3_7},
  langid    = {english}
}
```

### Chaniotis, Kyriakou & Tselikas (2015), PHP-FPM stacks versus Node.js

Ioannis K. Chaniotis, Kyriakos-Ioannis D. Kyriakou, Nikolaos D. Tselikas. "Is Node.js a Viable Option for Building Modern Web Applications? A Performance Evaluation Study." *Computing*, 97(10), 1023–1044, 2015. DOI 10.1007/s00607-014-0394-9.

**Content (per full text).** Apache 2.2.22 and Nginx 1.4.3 with the same PHP-FPM server, PHP 5.4.6, and Node.js 0.10.21 with `cluster`, on one server with a Core i7 920 and 9 GB (pp. 1031–1032). `weighttp` (p. 1033), Hello World, geohashing and a static file of 13.5 kB, 100 to 30,000 connections in steps of 250, HTTP keep-alive, each test repeated three times and averaged (pp. 1034–1035). In the Hello World test, Nginx is more than 2.5 times faster than Apache and Node.js is faster than both (p. 1035), with about 1.5 times the CPU use (p. 1036). In geohashing, Node.js is more than 2.5 times ahead of PHP (p. 1038). For the static file, Nginx uses about a quarter of the CPU of Node.js (p. 1040).

**Relevance and distinction.** The closest predecessor for PHP-FPM versus Node.js, so that comparison alone is no contribution of this thesis. It measures short HTTP requests and no server push. WebSocket appears only in the example architecture (p. 1031). It states no CPU or memory limits per variant and has no statistical test.

```bibtex
@article{chaniotis2015nodejs,
  author       = {Chaniotis, Ioannis K. and Kyriakou, Kyriakos-Ioannis D. and Tselikas, Nikolaos D.},
  title        = {Is {Node.js} a Viable Option for Building Modern Web Applications? {A} Performance Evaluation Study},
  journaltitle = {Computing},
  volume       = {97},
  number       = {10},
  pages        = {1023--1044},
  date         = {2015},
  doi          = {10.1007/s00607-014-0394-9},
  langid       = {english}
}
```

### Mufid et al. (2024), PHP with Swoole versus Express

Mohammad Robihul Mufid, Yogi Pratama, Arna Fariza, Saniyatul Mawaddah, Yunia Ikawati, Darmawan Aditama, Muhlis Tahir. "Design MicroServer Framework Library with Swoole for Real-time Application Development." *Jurnal Teknologi Informasi dan Terapan*, 11(2), 107–114, 2024. DOI 10.25047/jtit.v11i2.437 (confirmed through Crossref on 2026-11-09, Crossref gives 2025 as the publication date, the article itself 30 December 2024).

**Content (per full text).** The authors' PHP framework Xel Async on Swoole against an Express server, `wrk`, 60 s, GET and POST with Hello World JSON, 100 to 1,000 connections, one worker per variant, one Ryzen 3 machine with 8 GB (pp. 110–111). With GET at 1,000 connections, Xel reaches a 90th percentile latency of 44.91 ms and 29,999.52 requests per second, Express 199.83 ms and 4,990.23 (p. 111).

**Relevance and distinction.** Shows that PHP with an event loop need not be slower for HTTP. It compares the authors' own framework with another product, measures neither SSE nor WebSocket, and documents no repetitions or statistics.

**Not cited since 2026-12-02.** Section 3.3 was shortened to the nearest prior work, so this comparison with short HTTP requests no longer appears in the thesis.

```bibtex
@article{mufid2024design,
  author       = {Mufid, Mohammad Robihul and Pratama, Yogi and Fariza, Arna and Mawaddah, Saniyatul and Ikawati, Yunia and Aditama, Darmawan and Tahir, Muhlis},
  title        = {Design {MicroServer} Framework Library with {Swoole} for Real-time Application Development},
  journaltitle = {Jurnal Teknologi Informasi dan Terapan},
  volume       = {11},
  number       = {2},
  pages        = {107--114},
  date         = {2024},
  doi          = {10.25047/jtit.v11i2.437},
  langid       = {english}
}
```

### Van Berkel & Ali (2021), PHP and Node.js with SSE and WebSocket

Daan van Berkel, Bader Ali. "Performance Testing Real-Time Data in JavaScript." iO tech_hub, 11 May 2021. Developer blog, grey literature, no peer review stated. Result files in the public repository `iodigital-com/techhub-performance-testing-real-time-data-examples`.

**Content (per article, README and the 16 public result files).** 2, 10, 50 and 100 clients with 10, 50, 100 and 1,000 messages, 10 tests per variant, browser tabs through Puppeteer. PHP with Ratchet, ReactPHP and Swoole, Node.js with Express, the `http` module, `Websockets` and Socket.IO. The measure is the time between the first and the last received message. With 100 clients and 1,000 messages, SSE with ReactPHP takes 11,579 ms on average and SSE with Express 22,050 ms. In the mean, SSE with ReactPHP is ahead of both Node.js SSE variants in all 16 scenarios, without a statistical test.

**Relevance and distinction.** The closest source to this thesis, named openly as grey literature. It uses PHP only with an event loop and reports no PHP-FPM configuration, no resource limits per variant, no hardware and no statistical tests. The variants run in a fixed order. The README lists the Mercure hub as Node.js, but it is a Go program.

```bibtex
@online{vanberkel2021performance,
  author       = {van Berkel, Daan and Ali, Bader},
  title        = {Performance Testing Real-Time Data in {JavaScript}},
  organization = {iO tech\_hub},
  date         = {2021-05-11},
  url          = {https://techhub.iodigital.com/articles/performance-testing-real-time-data-in-javascript},
  urldate      = {2026-11-08},
  langid       = {english}
}
```

### Thirunavukkarasu et al. (2018), publish-subscribe in Node.js versus request-response in PHP

Gokul Sidarth Thirunavukkarasu, Benjamin Champion, Ben Horan, Mehdi Seyedmahmoudian, Alex Stojcevski. "IoT-Based System Health Management Infrastructure as a Service." In *Proceedings of the 2018 International Conference on Cloud Computing and Internet of Things (CCIOT 2018)*, 55–61, ACM, 2018. DOI 10.1145/3291064.3291070 (confirmed through Crossref on 2026-11-09).

**Content (per full text).** A preliminary test to choose the architecture of an IoT vehicle-monitoring system, with 1 to 1,000 simulated users (p. 60). The authors report better values for a publish-subscribe model in Node.js than for a request-response model in PHP (pp. 55, 60).

**Relevance and distinction.** Language, communication model and software stack change together (p. 58), so it shows no isolated effect of the language. SSE, WebSocket, repetitions, statistics and resources are not documented. Fig. 9 and Fig. 10 contain the same image, so no response times are taken from this paper (p. 59).

**Not cited since 2026-11-30.** Section 3.3 was shortened to the nearest prior work, so this preliminary test no longer appears in the thesis.

```bibtex
@inproceedings{thirunavukkarasu2018iot,
  author    = {Thirunavukkarasu, Gokul Sidarth and Champion, Benjamin and Horan, Ben and Seyedmahmoudian, Mehdi and Stojcevski, Alex},
  title     = {{IoT}-Based System Health Management Infrastructure as a Service},
  booktitle = {Proceedings of the 2018 International Conference on Cloud Computing and Internet of Things (CCIOT 2018)},
  pages     = {55--61},
  date      = {2018},
  doi       = {10.1145/3291064.3291070},
  langid    = {english}
}
```

### Tsindeliani et al. (2022), PHP WebSocket frameworks compared

Davyd Tsindeliani, Yuliia Povstyana, Nataliia Lishchyna, Andrii Yashchuk. "Latency Reduction in Real-time GPS Tracking in Android and the Web-based GPS Monitoring System." In *2022 12th International Conference on Dependable Systems, Services and Technologies (DESSERT)*, 1–7, IEEE, 2022. DOI 10.1109/DESSERT58054.2022.10018609 (confirmed through Crossref on 2026-11-09).

**Content (per full text, PDF pages).** Minimal prototypes with Workerman, Ratchet and Swoole on one virtual core of a Xeon E5-2680 v3 with 2 GB (pp. 5–6). 200 simultaneous connections with 50 messages per second each (p. 5). All prototypes handle more than 10,000 requests per second, but only Workerman opens more than 1,000 simultaneous connections before the others run out of memory (p. 5). The processing delay is 0.2 to 0.5 ms for all (p. 6).

**Relevance and distinction.** The closest study on PHP WebSocket servers. It has no Node.js variant, no SSE and no Reverb. Repetitions and statistics are not documented. The text switches between requests and messages per second.

```bibtex
@inproceedings{tsindeliani2022latency,
  author    = {Tsindeliani, Davyd and Povstyana, Yuliia and Lishchyna, Nataliia and Yashchuk, Andrii},
  title     = {Latency Reduction in Real-time {GPS} Tracking in {Android} and the Web-based {GPS} Monitoring System},
  booktitle = {2022 12th International Conference on Dependable Systems, Services and Technologies (DESSERT)},
  pages     = {1--7},
  date      = {2022},
  doi       = {10.1109/DESSERT58054.2022.10018609},
  langid    = {english}
}
```

### Estep (2013), persistent connections on mobile devices (optional)

Eliot Estep. *Mobile HTML5: Efficiency and Performance of WebSockets and Server-Sent Events*. Master's thesis, Aalto University and KTH Royal Institute of Technology, 2013. TRITA-ICT-EX-2013:198.

**Content (per full text, PDF pages 52–60 and 99–104).** A WebSocket chat and a separate SSE clock on Node.js 0.8.18, mobile devices over 3G, 4G and WiFi. Long keep-alive intervals save energy but delay the detection of broken connections (p. 102). Estep justifies Node.js by stating that servers with one operating system thread per request are quickly overburdened by persistent SSE connections (p. 59).

**Relevance and distinction.** Context for long-lived connections. The statement on threads is a reference to another source and no measurement. It covers no PHP and no server load.

```bibtex
@thesis{estep2013mobile,
  author      = {Estep, Eliot},
  title       = {Mobile {HTML5}: Efficiency and Performance of {WebSockets} and {Server-Sent Events}},
  type        = {Master's thesis},
  institution = {Aalto University and KTH Royal Institute of Technology},
  date        = {2013},
  url         = {https://www.diva-portal.org/smash/get/diva2%3A874674/FULLTEXT01.pdf},
  urldate     = {2026-11-08},
  langid      = {english}
}
```

### Gracia Orejuela, Gorozabel Bazurto & Chango Sailema (2024), long polling, WebSocket and SSE (optional)

Kevin José Gracia Orejuela, Melvin Bolívar Gorozabel Bazurto, Wilson Gustavo Chango Sailema. "Long polling, websockets y server-sent events: comunicación para el envío de datos en tiempo real." *Mikarimin. Revista Científica Multidisciplinaria*, 10(3), 101–120, 2024. DOI 10.61154/mrcm.v10i3.3272 (confirmed through Crossref on 2026-11-09).

**Content (per full text).** 2,000 requests per protocol on one computer. WebSocket has a mean of 2,781.77 ms and 284.86 transactions per second (pp. 107–109), SSE 1,889.92 ms and 399.68 (pp. 113–114). The abstract names WebSocket as the most suitable protocol for a scalable backend (p. 102).

**Relevance and distinction.** At most a methodological remark. Server language, load tool and concurrency are not stated, and the measurement targets differ per protocol, so no ranking follows from it. 2,000 requests are not 2,000 connections.

```bibtex
@article{graciaorejuela2024longpolling,
  author       = {Gracia Orejuela, Kevin Jos{\'e} and Gorozabel Bazurto, Melvin Bol{\'i}var and Chango Sailema, Wilson Gustavo},
  title        = {Long polling, websockets y server-sent events: comunicaci{\'o}n para el env{\'i}o de datos en tiempo real},
  journaltitle = {Mikarimin. Revista Cient{\'i}fica Multidisciplinaria},
  volume       = {10},
  number       = {3},
  pages        = {101--120},
  date         = {2024},
  doi          = {10.61154/mrcm.v10i3.3272},
  langid       = {spanish}
}
```

### Hohpe & Woolf (2003), Enterprise Integration Patterns

Gregor Hohpe, Bobby Woolf. *Enterprise Integration Patterns: Designing, Building, and Deploying Messaging Solutions*. Addison-Wesley, 2003. ISBN 978-0-321-20068-6.

**Content.** Catalog of patterns for message-based integration, including message channels such as publish-subscribe.

**Relevance.** Terms and foundations for Redis Pub/Sub and the queues in the fundamentals chapter.

**Checked by the author on 2026-11-30** on the pattern pages of the authors (enterpriseintegrationpatterns.com, Point-to-Point Channel and Publish-Subscribe Channel). A Point-to-Point Channel ensures that only one receiver consumes a message, and a Publish-Subscribe Channel delivers a copy of each event to every receiver. The book itself was not read, so the thesis uses only these two definitions (Section 2.4).

```bibtex
@book{hohpe2003eip,
  author    = {Hohpe, Gregor and Woolf, Bobby},
  title     = {Enterprise Integration Patterns: Designing, Building, and Deploying Messaging Solutions},
  publisher = {Addison-Wesley},
  date      = {2003},
  langid    = {english}
}
```

---

## Event-driven architecture (sources from the proposal)

The proposal names ten sources. Three of them already appear elsewhere (Hohpe & Woolf 2003, Laravel Queues, WHATWG Server-Sent Events). The others were checked individually on 2026-10-17, the record through Crossref, arXiv or the publisher's page, the content through the abstract. Only sources that support a concrete statement of the thesis are adopted. Two details of the proposal are corrected here (Laigner et al., Lazzari & Farias), and one source is not adopted (Tzialla et al., see below).

### Fielding (2000), REST and event-based integration

Roy Thomas Fielding. *Architectural Styles and the Design of Network-based Software Architectures*. Doctoral dissertation, University of California, Irvine, 2000.

**Content.** Derives the architectural style REST from network-based architectural styles. Section 3.6.1 describes the style "Event-based Integration" with its advantages and disadvantages.

**Use.** Definition of the request-response model of the web (REST, client-initiated interaction) as the counterpart to push techniques in the fundamentals chapter. Classification of event-based integration (Section 3.6.1). The statement in the proposal that request-response architectures reach limits with frequent updates cannot be supported directly from Fielding in this form. The definition is cited, not an assessment.

```bibtex
@thesis{fielding2000rest,
  author      = {Fielding, Roy Thomas},
  title       = {Architectural Styles and the Design of Network-based Software Architectures},
  type        = {phdthesis},
  institution = {University of California, Irvine},
  date        = {2000},
  url         = {https://ics.uci.edu/~fielding/pubs/dissertation/top.htm},
  urldate     = {2026-10-17},
  langid      = {english}
}
```

### Fowler (2017), meanings of "event-driven"

Martin Fowler. "What do you mean by 'Event-Driven'?" Blog post, 2017. https://martinfowler.com/articles/201701-event-driven.html

**Content.** Distinguishes four patterns that are grouped under "event-driven". Event Notification, Event-Carried State Transfer, Event Sourcing and CQRS.

**Use.** Clarification of terms in the fundamentals chapter. The system under study corresponds to the pattern Event Notification with the payload in the event (every scan is distributed to all clients). Note. Not a peer-reviewed contribution. Suitable for terms, not as evidence for empirical statements.

**Checked by the author on 2026-11-30** in the online text. In Event Notification, a system notifies other systems of a change and the source does not care much about the response, and an event need not carry much data. Event-Carried State Transfer is described for recipients that keep their own copy of the data, so that they never need to contact the source. The thesis classifies the system as Event Notification with the data of the scan in the event and justifies this through the notification without a response, not through the payload (Sections 2.4 and 4.1).

```bibtex
@online{fowler2017eventdriven,
  author  = {Fowler, Martin},
  title   = {What do you mean by ``Event-Driven''?},
  date    = {2017-02-07},
  url     = {https://martinfowler.com/articles/201701-event-driven.html},
  urldate = {2026-10-17},
  langid  = {english}
}
```

Date of the post (February 7, 2017) checked on the page on 2026-10-17.

### Laigner, Almeida, Assunção & Zhou (2026), challenges of event-based communication

Rodrigo Laigner, Ana Carolina Almeida, Wesley K. G. Assunção, Yongluan Zhou. "An Empirical Study on Challenges of Event Management in Microservice Architectures." *ACM Transactions on Software Engineering and Methodology*, 35(8), 1–62, 2026. DOI 10.1145/3776581. Preprint arXiv:2408.00440 (2024).

**Correction to the proposal.** The proposal names SIGMOD 2024. The paper appeared as an arXiv preprint in 2024 and was published in ACM TOSEM in 2026. The published version is cited.

**Content (per abstract).** Empirical study of the practices and challenges in designing, implementing, testing, monitoring and debugging event-based communication between microservices.

**Use.** Motivation (events decouple, but bring difficulties in debugging and monitoring) and placement of RQ3 and of the debugging and monitoring comparison (DECISIONS.md 5.13, 5.22).

**Checked on 2026-11-30 in the full text** of the open access TOSEM version in the ACM Digital Library, cross-checked with arXiv v1 of 1 August 2024. The HTML version has no page numbers, so the thesis cites sections. Repository mining of more than 8,000 Stack Overflow questions, 628 of them coded by hand (abstract, Section 3). There are no interviews and no performance measurements. One of five categories of challenges is Observability (Section 5.4). Developers find it hard to monitor the asynchronous event flow across microservices and to find the cause of disruptions in it (Section 5.4.1, Finding 7). The published abstract names auditing and debugging event flows among the problems. Messaging technology means the exchange of events between microservices through publish and subscribe (start of Section 5). SSE does not occur, WebSocket only as a tag and in one quotation on security.

```bibtex
@article{laigner2026event,
  author       = {Laigner, Rodrigo and Almeida, Ana Carolina and Assunção, Wesley K. G. and Zhou, Yongluan},
  title        = {An Empirical Study on Challenges of Event Management in Microservice Architectures},
  journaltitle = {ACM Transactions on Software Engineering and Methodology},
  volume       = {35},
  number       = {8},
  pages        = {1--62},
  date         = {2026},
  doi          = {10.1145/3776581},
  langid       = {english}
}
```

### Lazzari & Farias (2023), event-driven architecture and modularity

Luan Lazzari, Kleinner Farias. "Event-driven Architecture and REST Architectural Style: An Exploratory Study on Modularity." *Journal of Applied Research and Technology*, 21(3), 338–351, 2023. DOI 10.22201/icat.24486736e.2023.21.3.1764. Preprint L. Lazzari, K. Farias, arXiv:2110.14699 (2021).

**Correction to the proposal.** The proposal cites the arXiv preprint. The peer-reviewed version appeared in a journal in 2023 with a changed title. Following the rules of the template, the published version is cited.

**Author order corrected on 2026-11-30.** Until then this entry named Farias as first author, following the journal website. The article itself names Lazzari first on the title page and in the running head (p. 338). The journal website and its citation suggestion list Farias first. The thesis follows the byline of the article, the key changed from `farias2023modularity` to `lazzari2023modularity`.

**Content (per abstract).** Exploratory study that compares an event-driven and a REST-based implementation of the same application in terms of separation of concerns, coupling, cohesion, complexity and size.

**Checked on 2026-11-30 in the full text** (open access PDF of the journal). One order management application from a Confluent example, event-driven in Java with Kafka, and a second implementation with REST in Spring Boot MVC with Postgres, both by one of the authors (pp. 344–346). Five evolution scenarios and ten code metrics, most of them collected with SDMetrics, the separation of concerns counted by hand (pp. 342–344). Only mean, median and standard deviation are reported, there is no statistical test, and the authors name more data for a rigorous statistical analysis as future work (pp. 344, 350). Only one application was studied (p. 350). The event-driven version has a better separation of concerns and higher coupling, complexity and size (pp. 346–349). On cohesion the paper is inconsistent. The abstract counts cohesion among the measures where the event-driven version is outperformed, Section 5.2 reports a higher relational cohesion for it (pp. 338, 348–349). The thesis therefore makes no statement on cohesion. No runtime performance is measured, modularity is the only point of comparison (p. 340). The services communicate through Kafka, delivery to connected clients is not studied.

**Use.** Placement of RQ3 (complexity and maintainability) and of the code metrics (DECISIONS.md 5.22). Related work that also captures modularity through code metrics (corrected on 2026-11-30, the paper does not measure maintainability itself).

```bibtex
@article{lazzari2023modularity,
  author       = {Lazzari, Luan and Farias, Kleinner},
  title        = {Event-driven Architecture and {REST} Architectural Style: An Exploratory Study on Modularity},
  journaltitle = {Journal of Applied Research and Technology},
  volume       = {21},
  number       = {3},
  pages        = {338--351},
  date         = {2023},
  doi          = {10.22201/icat.24486736e.2023.21.3.1764},
  langid       = {english}
}
```

### Woodside (2021), performance models of event-driven architectures

Murray Woodside. "Performance Models of Event-Driven Architectures." In *Companion of the ACM/SPEC International Conference on Performance Engineering (ICPE '21)*, 145–149, 2021. DOI 10.1145/3447545.3451203.

**Content (per abstract).** Event-driven architectures improve scalability through stateless servers and asynchronous interaction. The contribution shows how event-driven and blocking, synchronous components can be represented together in a layered queueing model.

**Use.** Fundamentals (scalability through asynchronous interaction) and related work (model-based versus measurement-based performance evaluation). Fits the PHP side of the thesis, where a synchronous execution model (PHP-FPM) delivers events. Note. Workshop paper of WOSP-C 2021 in the companion volume, not a main conference paper.

**Checked on 2026-11-30 in the full text** (copy on research.spec.org, the ACM version is free to read). The statement that event-driven architecture improves scalability through stateless servers and asynchronous interactions is a premise of the paper with references to other sources, not a result (p. 145). The contribution is a method to represent event-driven and blocking components together in a layered queueing model (pp. 145–147). The comparison of architectures uses assumed CPU demands and shows that a single blocking component with a limited thread pool limits the throughput in the model (p. 148). There are no measurements of a running system. That this fits PHP-FPM is a conclusion of this thesis.

```bibtex
@inproceedings{woodside2021eda,
  author    = {Woodside, Murray},
  title     = {Performance Models of Event-Driven Architectures},
  booktitle = {Companion of the ACM/SPEC International Conference on Performance Engineering (ICPE '21)},
  pages     = {145--149},
  publisher = {ACM},
  date      = {2021},
  doi       = {10.1145/3447545.3451203},
  langid    = {english}
}
```

### Checked and not adopted, Tzialla et al. (2024)

Ioanna Tzialla, Jeffery Wang, Jingyi Zhu, Aurojit Panda. "Efficient Auditing of Event-driven Web Applications." In *Proceedings of the 19th European Conference on Computer Systems (EuroSys '24)*, 2024. DOI 10.1145/3627703.3650089.

The proposal cites the paper for challenges in monitoring and auditing event-driven systems. There, however, "auditing" means checking whether a server executed a web application faithfully (record-replay for Node.js applications on untrusted servers). That is a question of integrity, not of observability in operation, and touches no statement of this thesis. For challenges in monitoring and debugging, Laigner et al. (2026) is the suitable source.

### Checked and not adopted, Cabane & Farias (2024)

Hebert Cabane, Kleinner Farias. "On the impact of event-driven architecture on performance: An exploratory study." *Future Generation Computer Systems*, 153, 52–69, 2024. DOI 10.1016/j.future.2023.10.021.

Read by the author on 2026-11-15 in the authors' detailed version, the Elsevier page numbers were not assigned. The study compares the same e-commerce application as a monolith and as an event-driven architecture distributed over several services, in C# 9 with .NET 5, with load tests of 10, 25 and 50 concurrent users (JMeter, New Relic). The monolith needs clearly less RAM and has shorter response times, the event-driven version needs less CPU in the scenarios studied, so no architecture is ahead in all measures. The paper compares neither PHP and Node.js nor SSE and WebSocket and concerns communication between services, not delivery to many connected clients. Not adopted because of its low direct relevance and the page limit of the thesis. The entry was removed from `references.bib`.

## Empirical software engineering, validity framework

### Wohlin et al. (2024), experiment design and validity

Claes Wohlin, Per Runeson, Martin Höst, Magnus C. Ohlsson, Björn Regnell, Anders Wesslén. *Experimentation in Software Engineering*, 2nd edition. Springer, 2024. ISBN 978-3-662-69305-6. (First edition 2000/2012, the chapter structure on the types of validity is stable.)

**Use.** Framework of construct validity, internal validity, external validity and statistical conclusion validity (DECISIONS.md 5.8).

```bibtex
@book{wohlin2024experimentation,
  author    = {Wohlin, Claes and Runeson, Per and H{\"o}st, Martin and
               Ohlsson, Magnus C. and Regnell, Bj{\"o}rn and Wessl{\'e}n, Anders},
  title     = {Experimentation in Software Engineering},
  edition   = {2},
  publisher = {Springer},
  date      = {2024},
  doi       = {10.1007/978-3-662-69306-3},
  langid    = {english}
}
```

### Arcuri & Briand (2014), statistical tests in software engineering research

Andrea Arcuri, Lionel Briand. "A Hitchhiker's Guide to Statistical Tests for Assessing Randomized Algorithms in Software Engineering." *Software Testing, Verification and Reliability*, 24(3), 219–250, 2014. DOI 10.1002/stvr.1486.

**Use.** Always report significance tests together with an effect size. With enough runs, almost any difference becomes significant, even one without practical value. The paper also names the paired Wilcoxon test for paired data (DECISIONS.md 5.8). Checked in the full text on 2026-11-03.

**Checked by the author on 2026-11-15** in the authors' version, the Wiley page numbers are not confirmed. Cliff's delta and Romano et al. do not appear in the paper. It recommends the effect measure A12 by Vargha & Delaney (Section 7, pp. 16–17 of the authors' version) and therefore does not support the choice of Cliff's delta or of thresholds. With very large samples even practically irrelevant differences become significant, so effect sizes are needed in addition (pp. 16, 18). For paired data it uses the paired Wilcoxon test via `wilcox.test(X, Y, paired=TRUE)` (Section 10.2, p. 23), but calls it a rank-sum test, although the paired R function computes the signed-rank test. Cite Wilcoxon (1945) for the signed-rank test and this paper only for using a paired test on paired data. For independent samples its default recommendation is the two-sided Mann-Whitney U test (Section 10.3). For the same direction of comparison, and with A12 counting ties as half, Cliff's delta and A12 are equivalent (δ = 2·A12 − 1), so the choice changes no statement.

```bibtex
@article{arcuri2014hitchhiker,
  author       = {Arcuri, Andrea and Briand, Lionel},
  title        = {A Hitchhiker's Guide to Statistical Tests for Assessing
             Randomized Algorithms in Software Engineering},
  journaltitle = {Software Testing, Verification and Reliability},
  volume       = {24},
  number       = {3},
  pages        = {219--250},
  date         = {2014},
  doi          = {10.1002/stvr.1486},
  langid       = {english}
}
```

## Significance test

### Wilcoxon (1945), signed-rank test

Frank Wilcoxon. "Individual Comparisons by Ranking Methods." *Biometrics Bulletin*, 1(6), 80–83, 1945.

**Use.** Paired significance test (DECISIONS.md 5.8) on the run pairs of the alternating design. Distribution-free, without an assumption of normality. Implementation. `tools/orchestrate/stats.js` (`wilcoxonSignedRank`), exact null distribution up to 50 pairs without ties, otherwise normal approximation with continuity and tie correction. Not to be confused with the unpaired rank-sum test from the same paper.

```bibtex
@article{wilcoxon1945individual,
  author       = {Wilcoxon, Frank},
  title        = {Individual Comparisons by Ranking Methods},
  journaltitle = {Biometrics Bulletin},
  volume       = {1},
  number       = {6},
  pages        = {80--83},
  date         = {1945},
  doi          = {10.2307/3001968},
  langid       = {english}
}
```

### Hodges & Lehmann (1963), estimator of location based on the signed-rank statistic

J. L. Hodges, Jr., E. L. Lehmann. "Estimates of Location Based on Rank Tests." *The Annals of Mathematical Statistics*, 34(2), 598–611, 1963. Institute of Mathematical Statistics. DOI 10.1214/aoms/1177704172. Metadata confirmed in Crossref on 2026-11-16. Crossref lists the first author only as "J. L. Hodges", the title page reads "J. L. Hodges, Jr." (checked by the author on 2026-11-16).

**Use.** Original source of the Hodges-Lehmann estimator, which the descriptive sensitivity analysis reports, and of the role of symmetry for reading the signed-rank test (DECISIONS.md 5.8).

**Checked by the author on 2026-11-16 in the original PDF, cross-checked independently.**

- p. 603. The estimator is the median of the Walsh averages (d_i + d_j) / 2. The page also relates it to the sign test.
- pp. 606–607. Symmetry and its meaning for the interpretation.
- p. 607. A random assignment within paired experiments can justify the symmetry. This does not carry over to this thesis. In the first run, A always ran before B. In the second run, the order alternates by run number (A, B and B, A). It is balanced, but not randomised.

**Not supported.** The term "pseudo-median" and the statement that median and pseudo-median can differ in sign (DECISIONS.md 5.8, correction of 2026-11-16). Do not cite the paper for them.

```bibtex
@article{hodges1963estimates,
  author       = {Hodges, Jr., J. L. and Lehmann, E. L.},
  title        = {Estimates of Location Based on Rank Tests},
  journaltitle = {The Annals of Mathematical Statistics},
  volume       = {34},
  number       = {2},
  pages        = {598--611},
  date         = {1963},
  doi          = {10.1214/aoms/1177704172},
  langid       = {english}
}
```

### NIST Dataplot Reference Manual, signed rank test (assumptions)

National Institute of Standards and Technology. "Signed Rank Test." *Dataplot Reference Manual*. https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/signrank.htm. Page created 2001-06-05, last updated 2023-12-11, accessed 2026-11-16.

**Use.** Assumptions of the Wilcoxon signed-rank test and the sign test as the alternative without symmetry (DECISIONS.md 5.8).

**Checked on 2026-11-16 in the online text.**

- Following Conover, the test assumes that each difference d_i has a symmetric distribution, that the d_i are mutually independent, that all d_i have the same mean and that the scale is at least interval.
- Because of the symmetry assumption, the null hypothesis can be stated in terms of the mean or the median.
- The sign test has weaker assumptions. If symmetry is not reasonable, the sign test is preferred.

**Note for writing.** The page summarises Conover (1999), *Practical Nonparametric Statistics*, 3rd edition, pp. 352–364. Cite NIST as the source of this summary and not Conover, which was not read. Independence is an assumption of the test. How strongly the paired runs depend on each other over time is a finding of this thesis (DECISIONS.md 5.8) and not a statement of the source. The page states the hypotheses in terms of population means, while the thesis reports median differences, which is why the symmetry matters.

```bibtex
@online{nist-dataplot-signrank,
  author     = {{National Institute of Standards and Technology}},
  title      = {Signed Rank Test},
  titleaddon = {{Dataplot} Reference Manual},
  date       = {2023-12-11},
  url        = {https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/signrank.htm},
  urldate    = {2026-11-16},
  langid     = {english}
}
```

### Hollander, Wolfe & Chicken, nonparametric textbook (replaced)

**Status.** Replaced on 2026-11-16 by Hodges & Lehmann (1963) and the NIST Dataplot page. Chapter 3 was not accessible, and the author decided against borrowing the printed book. The book is not cited and is not in `references.bib`. The entry stays as the record of what it was meant to support.

Myles Hollander, Douglas A. Wolfe, Eric Chicken. *Nonparametric Statistical Methods*, 3rd edition. Wiley Series in Probability and Statistics. Wiley. ISBN 978-0-470-38737-5 (hardcover), 848 pages. Online edition DOI 10.1002/9781119196037.

**Intended use.** Reference for what the Wilcoxon signed-rank test assumes and how its result is to be read (DECISIONS.md 5.8, section on the symmetry of the paired differences).

**What was checked on 2026-11-08.** Title, authors, edition, ISBN and page count on the publisher's product page. DOI, series and the page range of Chapter 3 "The One-Sample Location Problem" (pp. 39–114) in Crossref. The section titles and their first pages in the publisher's table of contents.

| Section | Title in the table of contents | Starts on |
|---|---|---|
| 3.1 | A Distribution-Free Signed Rank Test (Wilcoxon) | p. 40 |
| 3.2 | An Estimator Associated with Wilcoxon's Signed Rank Statistic (Hodges–Lehmann) | p. 56 |
| 3.3 | A Distribution-Free Confidence Interval Based on Wilcoxon's Signed Rank Test (Tukey) | p. 59 |
| 3.4 | A Distribution-Free Sign Test (Fisher) | p. 63 |
| 3.9 | An Asymptotically Distribution-Free Test of Symmetry (Randles–Fligner–Policello–Wolfe, Davis–Quade) | p. 94 |

**Former check note (closed on 2026-11-16 by the replacement).** The text of the book was not available, only its table of contents. Chapter 3 was again not accessible on 2026-11-15. It is therefore not confirmed that the book supports the statements below, and no exact page for any of them is known. Do not cite the book before these points are checked in the original.

- Section 3.1 (from p. 40). Does it assume that the differences are symmetric about a common median, and what does it say about the meaning of the test when they are not?
- Section 3.2 (from p. 56). Is the estimator defined as the median of the Walsh averages? Does the book call it a pseudo-median, or does it relate it to the median in another way?
- Section 3.4 (from p. 63). Does the sign test get by without the symmetry assumption?
- Year of publication. Wiley lists December 2013 for the hardcover (ISBN 978-0-470-38737-5) and November 2013 for an e-book (ISBN 978-1-118-55329-9), plus an electronic format dated July 2015 with another ISBN (checked by the author on 2026-11-15). Crossref lists 2015 for the online edition. Use 2013 for the printed edition named above and confirm it on the copyright page when the book is read.
- Enter the exact pages for each statement after the check. The entry is not yet in `references.bib`.

```bibtex
@book{hollander2013nonparametric,
  author    = {Hollander, Myles and Wolfe, Douglas A. and Chicken, Eric},
  title     = {Nonparametric Statistical Methods},
  edition   = {3},
  series    = {Wiley Series in Probability and Statistics},
  publisher = {Wiley},
  date      = {2013},
  isbn      = {978-0-470-38737-5},
  doi       = {10.1002/9781119196037},
  langid    = {english}
}
```

### Mann & Whitney (1947), unpaired U test (replaced)

Henry B. Mann, Donald R. Whitney. "On a Test of Whether one of Two Random Variables is Stochastically Larger than the Other." *The Annals of Mathematical Statistics*, 18(1), 50–60, 1947. DOI 10.1214/aoms/1177730491.

**Status.** Planned method until 2026-10-16, replaced by the paired Wilcoxon test, which uses the pair structure of the alternating design. Documented so that the revision of the decision remains traceable.

```bibtex
@article{mann1947test,
  author       = {Mann, H. B. and Whitney, D. R.},
  title        = {On a Test of Whether one of Two Random Variables is
             Stochastically Larger than the Other},
  journaltitle = {The Annals of Mathematical Statistics},
  volume       = {18},
  number       = {1},
  pages        = {50--60},
  date         = {1947},
  doi          = {10.1214/aoms/1177730491},
  langid       = {english}
}
```

### Armitage, McPherson & Rowe (1969), repeated testing on accumulating data

P. Armitage, C. K. McPherson, B. C. Rowe. "Repeated Significance Tests on Accumulating Data." *Journal of the Royal Statistical Society, Series A (General)*, 132(2), 235–244, 1969. DOI 10.2307/2343787 (confirmed through Crossref on 2026-10-17).

**Use.** Reason why interim analyses are not a stopping criterion in the main campaigns and why the number of repetitions is fixed in advance from a pilot (DECISIONS.md 5.9). Testing repeatedly on accumulating data and stopping at significance raises the type I error rate well above the nominal level.

```bibtex
@article{armitage1969repeated,
  author       = {Armitage, P. and McPherson, C. K. and Rowe, B. C.},
  title        = {Repeated Significance Tests on Accumulating Data},
  journaltitle = {Journal of the Royal Statistical Society. Series A (General)},
  volume       = {132},
  number       = {2},
  pages        = {235--244},
  date         = {1969},
  doi          = {10.2307/2343787},
  langid       = {english}
}
```

### Kerr (1998), fixing hypotheses before the results

Norbert L. Kerr. "HARKing: Hypothesizing After the Results are Known." *Personality and Social Psychology Review*, 2(3), 196–217, 1998. DOI 10.1207/s15327957pspr0203_4.

**Use.** Reason for fixing the hypotheses H1–H11 before data collection (DECISIONS.md 5.18). HARKing means presenting a hypothesis derived afterwards from the results as if it had been formulated in advance.

```bibtex
@article{kerr1998harking,
  author       = {Kerr, Norbert L.},
  title        = {{HARKing}: Hypothesizing After the Results are Known},
  journaltitle = {Personality and Social Psychology Review},
  volume       = {2},
  number       = {3},
  pages        = {196--217},
  date         = {1998},
  doi          = {10.1207/s15327957pspr0203_4},
  langid       = {english}
}
```

## Effect size

### Cliff (1993), Cliff's delta

Norman Cliff. "Dominance Statistics: Ordinal Analyses to Answer Ordinal Questions." *Psychological Bulletin*, 114(3), 494–509, 1993.

**Use.** Classified effect measure (DECISIONS.md 5.8). Ordinal, without the interval scale assumption of Cohen's d, and therefore better suited to latency data than parametric effect measures.

```bibtex
@article{cliff1993dominance,
  author       = {Cliff, Norman},
  title        = {Dominance Statistics: Ordinal Analyses to Answer Ordinal
             Questions},
  journaltitle = {Psychological Bulletin},
  volume       = {114},
  number       = {3},
  pages        = {494--509},
  date         = {1993},
  doi          = {10.1037/0033-2909.114.3.494},
  langid       = {english}
}
```

### Romano, Kromrey, Coraggio & Skowronek (2006), thresholds for Cliff's delta

Jeanine Romano, Jeffrey D. Kromrey, Jesse Coraggio, Jeff Skowronek. "Appropriate Statistics for Ordinal Level Data: Should We Really Be Using t-test and Cohen's d for Evaluating Group Differences on the NSSE and Other Surveys?" Paper presented at the Annual Meeting of the Florida Association of Institutional Research, 2006.

**Use.** Thresholds fixed in advance (|δ| < 0.147 negligible, < 0.33 small, < 0.474 medium, otherwise large, DECISIONS.md 5.8). The four categories are an operationalization of this thesis.

**Source (pp. 14–15).** Romano et al. assign Cliff's delta values of 0.147, 0.33 and 0.474 to Cohen's d of 0.20, 0.50 and 0.80 (small, medium, large) and justify this with the non-overlap of two normal distributions, citing Cohen (1988). The paper gives no four-level classification. Conference paper without journal peer review, presented on February 1–3, 2006, in Cocoa Beach, Florida. The thesis can mention this openly.

**Qualification (own calculation, not a statement of the paper).** The three values approximately correspond to Cohen's non-overlap measure U1. A direct calculation of Cliff's delta for two normal distributions with equal variance, shifted by d, gives about 0.112, 0.276 and 0.428. The four effect classes of this thesis are therefore a fixed convention and not an exact conversion.

**Checked by the author on 2026-11-09** on the printed pages 14–15 of the [PDF archived by the Internet Archive on 2007-07-16](https://web.archive.org/web/20070716131907/http://www.florida-air.org/romano06.pdf), originally on the website of the Florida Association of Institutional Research. A [reference record of the National Diet Library of Japan](https://crd.ndl.go.jp/reference/entry/index.php?id=1000315787&page=ref_view) documents the same archived file. The earlier claim that the thresholds became established through Arcuri & Briand (2014) is not correct and has been removed.

```bibtex
@inproceedings{romano2006appropriate,
  author    = {Romano, Jeanine and Kromrey, Jeffrey D. and Coraggio, Jesse
               and Skowronek, Jeff},
  title     = {Appropriate Statistics for Ordinal Level Data: Should We
               Really Be Using t-test and Cohen's d for Evaluating Group
               Differences on the {NSSE} and Other Surveys?},
  booktitle = {Annual Meeting of the Florida Association of Institutional
               Research},
  date      = {2006},
  url       = {https://web.archive.org/web/20070716131907/http://www.florida-air.org/romano06.pdf},
  urldate   = {2026-11-09},
  langid    = {english}
}
```

### Kerby (2014), rank-biserial correlation for paired data

Dave S. Kerby. "The Simple Difference Formula: An Approach to Teaching Nonparametric Correlation." *Comprehensive Psychology*, 3, 2014. DOI 10.2466/11.IT.3.1 (confirmed through Crossref on 2026-10-17).

**Use.** Effect measure reported in addition to Cliff's delta, r = (W⁺ − W⁻) / (W⁺ + W⁻), which fits the Wilcoxon signed-rank test directly. Share of the rank sum that favors one direction minus the share that speaks against it (DECISIONS.md 5.8).

```bibtex
@article{kerby2014simple,
  author       = {Kerby, Dave S.},
  title        = {The Simple Difference Formula: An Approach to Teaching
             Nonparametric Correlation},
  journaltitle = {Comprehensive Psychology},
  volume       = {3},
  date         = {2014},
  doi          = {10.2466/11.IT.3.1},
  langid       = {english}
}
```

### Vargha & Delaney (2000), related measure, for delimitation

András Vargha, Harold D. Delaney. "A Critique and Improvement of the CL Common Language Effect Size Statistics of McGraw and Wong." *Journal of Educational and Behavioral Statistics*, 25(2), 101–132, 2000. DOI 10.3102/10769986025002101.

**Use.** Delimitation, not the source of the thresholds used. The measure A₁₂ is mathematically equivalent to Cliff's delta (δ = 2·A₁₂ − 1), but Vargha & Delaney use their own, slightly different thresholds.

```bibtex
@article{vargha2000critique,
  author       = {Vargha, Andr{\'a}s and Delaney, Harold D.},
  title        = {A Critique and Improvement of the {CL} Common Language
             Effect Size Statistics of {M}c{G}raw and Wong},
  journaltitle = {Journal of Educational and Behavioral Statistics},
  volume       = {25},
  number       = {2},
  pages        = {101--132},
  date         = {2000},
  doi          = {10.3102/10769986025002101},
  langid       = {english}
}
```

## Multiple comparisons

### Holm (1979), Holm-Bonferroni correction

Sture Holm. "A Simple Sequentially Rejective Multiple Test Procedure." *Scandinavian Journal of Statistics*, 6(2), 65–70, 1979.

**Use.** Correction per test family over 39 planned tests (13 comparisons × 3 load levels, DECISIONS.md 5.8, 5.15). Controls the familywise error rate under any dependence between the tests and has more power than the Bonferroni correction. Implementation. `holmCorrection` in `tools/orchestrate/stats.js`.

```bibtex
@article{holm1979simple,
  author       = {Holm, Sture},
  title        = {A Simple Sequentially Rejective Multiple Test Procedure},
  journaltitle = {Scandinavian Journal of Statistics},
  volume       = {6},
  number       = {2},
  pages        = {65--70},
  date         = {1979},
  langid       = {english}
}
```

## Confidence intervals

### Efron & Tibshirani (1993), bootstrap

Bradley Efron, Robert J. Tibshirani. *An Introduction to the Bootstrap*. Chapman & Hall, 1993. ISBN 978-0-412-04231-7.

**Use.** 95% confidence interval for the median of the paired differences (nonparametric bootstrap, percentile method, 10,000 resamples with a fixed seed, DECISIONS.md 5.8). Crossref lists the DOI with the year 1994 (Chapman and Hall/CRC), the first edition of 1993 is cited.

```bibtex
@book{efron1993bootstrap,
  author    = {Efron, Bradley and Tibshirani, Robert J.},
  title     = {An Introduction to the Bootstrap},
  publisher = {Chapman \& Hall},
  date      = {1993},
  doi       = {10.1201/9780429246593},
  langid    = {english}
}
```

## Measurement resolution

### Widrow & Kollár (2008), quantization noise

Bernard Widrow, István Kollár. *Quantization Noise: Roundoff Error in Digital Computation, Signal Processing, Control, and Communications*. Cambridge University Press, 2008. ISBN 978-0-521-88671-0. DOI 10.1017/CBO9780511754661 (confirmed through Crossref on 2026-10-17).

**Use.** Reason for using the mean per run as the test statistic (DECISIONS.md 5.8). If timestamps are rounded to whole milliseconds and the events are not coupled to the millisecond grid, the rounding error is approximately uniform and zero on average. Under these conditions the mean of many rounded values is finely resolved and unbiased, while the median stays tied to the grid.

**Checked by the author on 2026-11-15** in Chapter 5, Section 5.6, pp. 107–108. If the conditions of the quantizing theorems hold, the quantization noise can be described as uniform between −q/2 and +q/2 with mean zero. The condition concerns how the input values are spread relative to the quantization grid, it does not hold automatically for every rounded timestamp. For this thesis it is plausible, because send and receive times are not tied to the millisecond grid, but it is not shown, since times below one millisecond were not recorded. Dependencies between rounding errors also matter. Word the statement conditionally in DECISIONS.md 5.8 and in the text.

**Note of 2026-11-30.** The thesis cites the book only for rounding. That truncation shifts the error by half a step and that this shift cancels in the difference of two equally truncated timestamps is a conclusion of the thesis (Section 5.7).

```bibtex
@book{widrow2008quantization,
  author    = {Widrow, Bernard and Koll{\'a}r, Istv{\'a}n},
  title     = {Quantization Noise: Roundoff Error in Digital Computation,
               Signal Processing, Control, and Communications},
  publisher = {Cambridge University Press},
  date      = {2008},
  doi       = {10.1017/CBO9780511754661},
  langid    = {english}
}
```

## Pseudoreplication and unit of analysis

### Hurlbert (1984), pseudoreplication

Stuart H. Hurlbert. "Pseudoreplication and the Design of Ecological Field Experiments." *Ecological Monographs*, 54(2), 187–211, 1984.

**Use.** Reason for using the k6 run instead of the single event as the unit of analysis (DECISIONS.md 5.8). The basic statement, that dependent observations (here events of the same run with shared process state and shared host load) must not enter a test as an independent sample, is accepted across disciplines. The transfer from ecology to software measurements should be briefly explained in the thesis.

```bibtex
@article{hurlbert1984pseudoreplication,
  author       = {Hurlbert, Stuart H.},
  title        = {Pseudoreplication and the Design of Ecological Field
             Experiments},
  journaltitle = {Ecological Monographs},
  volume       = {54},
  number       = {2},
  pages        = {187--211},
  date         = {1984},
  doi          = {10.2307/1942661},
  langid       = {english}
}
```

## Methodology of performance measurements

### Georges, Buytaert & Eeckhout (2007), repeated measurements, warm-up

Andy Georges, Dries Buytaert, Lieven Eeckhout. "Statistically Rigorous Java Performance Evaluation." In *Proceedings of OOPSLA 2007*, 57–76, 2007.

**Use.** Warm-up runs (Section 4.2, also Sections 2.1.2 and 6.2.2, DECISIONS.md 5.9). Georges et al. recommend determining the end of the start-up phase from the coefficient of variation of the last iterations. The fixed number of 5 warm-up runs is a decision of this thesis. The paper refers to JVM benchmarks, and its abstract covers other runtimes only in part. The transfer to OPcache, the V8 JIT, connection setup and the file system cache is a conclusion of this thesis. In Section 6.1, a Kolmogorov-Smirnov test did not reject approximate normality for more than 90 % of the experiments, while a minority of the measurements was skewed or bimodal. A test that does not reject normality does not prove it. The paper is not cited for the choice of the test (DECISIONS.md 5.8).

**Locations (checked by the author on 2026-11-09).** The PDF of 20 pages covers pp. 57–76 and shows no printed page numbers. The page numbers are derived as PDF page plus 56.

| Statement | Section | PDF page | Page |
|---|---|---|---|
| In the first iteration a VM does class loading and most of the JIT compilation | 2.1.2 | 4 | 60 |
| Steady state is reached once the coefficient of variation of the last k iterations falls below a threshold such as 0.01 or 0.02 | 4.2 | 10 | 66 |
| A Kolmogorov-Smirnov test does not reject approximate normality for more than 90 % of the experiments. This does not prove normality | 6.1 | 12 | 68 |
| In the measurements of Figure 11, more than ten iterations pass before steady state is reached, k = 10 iterations with a coefficient of variation below 0.02 are retained | 6.2.2 | 15–16 | 71–72 |
| Confidence intervals do not require normally distributed data, because of the central limit theorem. Independence and further conditions remain required | 3.2.3 | 7 | 63 |

**CHECK BY HAND.** Word the transfer to PHP and Node.js as a conclusion of this thesis when writing the text. The paper works with parametric methods. Corrected on 2026-11-04, warm-up passages checked by the author on 2026-11-07.

```bibtex
@inproceedings{georges2007statistically,
  author    = {Georges, Andy and Buytaert, Dries and Eeckhout, Lieven},
  title     = {Statistically Rigorous Java Performance Evaluation},
  booktitle = {Proceedings of the 22nd ACM SIGPLAN Conference on
               Object-Oriented Programming Systems and Applications
               (OOPSLA)},
  pages     = {57--76},
  date      = {2007},
  doi       = {10.1145/1297027.1297033},
  langid    = {english}
}
```

### Kalibera & Jones (2013), number of repetitions

Tomas Kalibera, Richard Jones. "Rigorous Benchmarking in Reasonable Time." In *Proceedings of the 2013 International Symposium on Memory Management (ISMM)*, 63–74, 2013. DOI 10.1145/2464157.2464160.

**Use.** Fixing the number of repetitions from an initial experiment instead of across the board (DECISIONS.md 5.9). Sections 9 and 9.1 estimate the variances at the levels of an experiment from an initial experiment and derive optimal repetition counts for all levels except the highest. The counts stay optimal as long as the variances of the real experiments are similar. A benchmark on a given platform is typically prone to much less nondeterminism than the worst cases of published corner-case studies. Repetition is most needed where most uncertainty arises.

**Limits.** The 20 to 30 repetitions suggested in Section 9.1 refer to the initial experiment and not to the main measurement. The source does not validate the 90 runs of this thesis, which follow from the stability criterion in DECISIONS.md 5.9. It is not cited for the choice of the test.

**Checked by the author on 2026-11-09** in the PDF of the Kent Academic Repository. The copy shows no printed page numbers. The bibliographic page range is 63–74, so the places are given by section.

```bibtex
@inproceedings{kalibera2013rigorous,
  author    = {Kalibera, Tomas and Jones, Richard},
  title     = {Rigorous Benchmarking in Reasonable Time},
  booktitle = {Proceedings of the 2013 International Symposium on Memory
               Management (ISMM)},
  pages     = {63--74},
  date      = {2013},
  doi       = {10.1145/2464157.2464160},
  langid    = {english}
}
```

### Hoefler & Belli (2015), not assuming a normal distribution

Torsten Hoefler, Roberto Belli. "Scientific Benchmarking of Parallel Computing Systems: Twelve Ways to Tell the Masses When Reporting Performance Results." In *Proceedings of the International Conference for High Performance Computing, Networking, Storage and Analysis (SC15)*, article 73, 73:1–73:12, 2015. DOI 10.1145/2807591.2807644.

**Use.** Rules 5 to 8 checked by the author in the original on 2026-11-07, and their places in the ACM PDF on 2026-11-09.

- **Rule 5 (PDF p. 4).** Report confidence intervals for nondeterministic measurement values. Use, confidence intervals of the median difference (DECISIONS.md 5.8).
- **Rule 6 (PDF p. 5).** "Do not assume normality of collected data (e.g., based on the number of samples) without diagnostic checking." The passage before the rule (PDF p. 4) names the Shapiro-Wilk test and recommends checking its result with a Q-Q plot. For data that are not normally distributed, the paper names the median, quartiles, nonparametric confidence intervals of the median and the Kruskal-Wallis test. It names neither the Wilcoxon signed-rank test nor paired tests (full-text search on 2026-11-08). It therefore supports not assuming normality, but not the specific choice of the test, which rests on the paired design and on Wilcoxon (1945). Use, reason for not assuming a normal distribution (DECISIONS.md 5.8). The check of the skewness in the pilot is such a diagnostic check. Cited in the thesis as `\cite[Rule~6]{hoefler2015scientific}`.
- **Rule 7 (PDF p. 6).** Compare nondeterministic data in a statistically sound way. Use, reason for comparing through tests and confidence intervals instead of single measured values (DECISIONS.md 5.8).
- **Rule 8 (PDF p. 6).** Check whether the mean, the median or other percentiles are meaningful to report. Use, reason for reporting the median, p95 and p99 in addition to the mean per run (DECISIONS.md 5.8, together with Dean & Barroso 2013). **Rule 8 not cited since 2026-12-04.** Section 5.4 now only says that the median, the percentiles and the maximum are recorded, because Chapter 6 does not report them. Rules 5 and 6 remain cited.

The paper comes from high-performance computing. The transfer to measurements of web servers is a conclusion of this thesis and is worded that way in the text.

**Note on the pages.** The ACM version (copyright notice and DOI on p. 1) shows no printed page labels, as the author checked on 2026-11-09. Places are therefore given as PDF pages, and the thesis cites by rule number, for example `\cite[Rule~6]{hoefler2015scientific}`. Crossref lists pages 1-12 without an article number. Article 73 with pages 73:1–73:12 follows the [ETH Research Collection](https://www.research-collection.ethz.ch/entities/publication/3168b0c1-a308-4a57-8157-9d1764e58cd8) and the [publication list of Torsten Hoefler](https://htor.inf.ethz.ch/publications/index.php?pub=222).

```bibtex
@inproceedings{hoefler2015scientific,
  author    = {Hoefler, Torsten and Belli, Roberto},
  title     = {Scientific Benchmarking of Parallel Computing Systems: Twelve Ways to Tell the Masses When Reporting Performance Results},
  booktitle = {Proceedings of the International Conference for High Performance Computing, Networking, Storage and Analysis (SC15)},
  pages     = {73:1--73:12},
  date      = {2015},
  doi       = {10.1145/2807591.2807644},
  langid    = {english}
}
```

## Latency from the user perspective

### Dean & Barroso (2013), tail latency

Jeffrey Dean, Luiz André Barroso. "The Tail at Scale." *Communications of the ACM*, 56(2), 74–80, 2013. DOI 10.1145/2408776.2408794.

**Use.** Reason for reporting p95, p99 and the maximum in addition to the mean per run (DECISIONS.md 5.8). In large services, tail latencies shape the user experience more than the average shows.

**Checked by the author on 2026-11-15** in the journal version. The paper concerns large online services in which one user request involves many servers (pp. 74–75). At that scale, rare slow partial responses clearly affect the end-to-end latency, and averages alone do not capture this (pp. 74–75). The paper gives the example that if one partial response takes longer than one second with a probability of 1 %, a request that involves 100 servers in parallel waits longer than one second in about 63 % of cases (p. 75).

**Note for writing.** The transfer to many server-push connections on a single Raspberry Pi is a conclusion of this thesis.

```bibtex
@article{dean2013tail,
  author       = {Dean, Jeffrey and Barroso, Luiz Andr{\'e}},
  title        = {The Tail at Scale},
  journaltitle = {Communications of the ACM},
  volume       = {56},
  number       = {2},
  pages        = {74--80},
  date         = {2013},
  doi          = {10.1145/2408776.2408794},
  langid       = {english}
}
```

### Nielsen (1993), response time limits

Jakob Nielsen. *Usability Engineering*. Academic Press, Boston, 1993. Chapter 5 (response times). ISBN 0-12-518405-0 (publisher, place and ISBN confirmed through Open Library on 2026-10-17). The author also summarizes the three limits (0.1 s, 1 s, 10 s) online (nngroup.com/articles/response-times-3-important-limits).

**Use.** Latency limit of 1,000 ms in the saturation criterion (DECISIONS.md 5.17). Up to about one second, a delay does not interrupt the flow of thought of users.

```bibtex
@book{nielsen1993usability,
  author    = {Nielsen, Jakob},
  title     = {Usability Engineering},
  publisher = {Academic Press},
  location  = {Boston},
  date      = {1993},
  langid    = {english}
}
```

## Container virtualization, external validity

### Felter, Ferreira, Rajamony & Rubio (2015), overhead of Docker

Wes Felter, Alexandre Ferreira, Ram Rajamony, Juan Rubio. "An Updated Performance Comparison of Virtual Machines and Linux Containers." In *Proceedings of ISPASS 2015*, 171–172, 2015.

**Content (checked by the author on 2026-11-15 in the IEEE abstract and the longer IBM research report, the two-page IEEE text itself was not seen).** Compares KVM, Docker containers and, in the longer study, native execution as a reference. According to the abstract, containers reach equal or better performance than virtual machines in almost all cases studied, and both need suitable tuning for I/O-intensive applications. Cite only these two statements, and not as a general law.

**Use.** For external validity. The results hold for PHP and Node.js under Docker, not automatically for bare-metal operation.

**Note for writing.** That the overhead of Docker affects PHP and Node.js alike is not in the source. It is a conclusion of this thesis (same setup and same front proxy for all variants) and must be worded that way in the text. The ISPASS paper has only two pages.

**Not cited since 2026-12-16.** The paragraph on external validity in Section 7.6 was shortened, so the comparison of containers and virtual machines no longer appears in the thesis.

```bibtex
@inproceedings{felter2015updated,
  author    = {Felter, Wes and Ferreira, Alexandre and Rajamony, Ram and
               Rubio, Juan},
  title     = {An Updated Performance Comparison of Virtual Machines and
               Linux Containers},
  booktitle = {Proceedings of the IEEE International Symposium on
               Performance Analysis of Systems and Software (ISPASS)},
  pages     = {171--172},
  date      = {2015},
  doi       = {10.1109/ISPASS.2015.7095802},
  langid    = {english}
}
```

## Protocol specifications

### RFC 6455, the WebSocket protocol

I. Fette, A. Melnikov. "The WebSocket Protocol." RFC 6455, IETF, December 2011. DOI 10.17487/RFC6455.

**Use.** Formal definition of WebSocket. Distinction from the Pusher Channels protocol, which Laravel Reverb uses on top (`prototypes/php-laravel/README.md`).

**Checked by the author on 2026-11-30** in the RFC. Section 4 covers the opening handshake, Section 5 the framing. Section 7.2.3 leaves reconnecting after an abnormal closure to the client and says that clients should use some form of backoff.

```bibtex
@techreport{fette2011websocket,
  author      = {Fette, I. and Melnikov, A.},
  title       = {The WebSocket Protocol},
  institution = {IETF},
  number      = {RFC 6455},
  date        = {2011},
  doi         = {10.17487/RFC6455},
  langid      = {english}
}
```

### WHATWG HTML Living Standard, Server-Sent Events

WHATWG. "9.2 Server-Sent Events." *HTML Living Standard*. https://html.spec.whatwg.org/multipage/server-sent-events.html (updated continuously, state the access date).

**Use.** Formal definition of SSE. Unlike WebSocket, SSE is not an IETF RFC but part of the WHATWG standard. The thesis can briefly mention this difference in publication status. The standard also specifies that EventSource reestablishes a dropped connection automatically. After a server restart, all clients therefore reconnect almost simultaneously, which is the case of the connection storm phase (DECISIONS.md 5.10).

**Checked on 2026-11-18 in the online text.** Section 9.2.6 "Interpreting an event stream" says that a line starting with a colon is ignored, so a comment line such as `: connected` produces no event in the browser. Section 9.2.7 "Authoring notes" suggests such comment lines against proxies that drop idle connections. Use, the comment that the SSE prototypes send when the connection is ready, which marks the end of the connection setup (DECISIONS.md 5.14).

**Checked on 2026-12-09 in the online text.** Section 9.2.6 "Interpreting an event stream" says that a field named `retry` whose value consists only of ASCII digits sets the reconnection time of the event stream. Section 9.2.3 "Processing model" says that the user agent waits for this reconnection time before it reconnects and may optionally wait longer, in particular with an exponential backoff after a failed attempt. The backoff is therefore optional for browsers and not prescribed. Use, staggered reconnection after a restart in the discussion (Lokato recommendation in Section 7.4).

```bibtex
@online{whatwg-sse,
  author  = {{WHATWG}},
  title   = {{HTML} Living Standard: 9.2 Server-Sent Events},
  url     = {https://html.spec.whatwg.org/multipage/server-sent-events.html},
  urldate = {2026-08-25},
  langid  = {english}
}
```

### RFC 5905, Network Time Protocol version 4

D. Mills, J. Martin (ed.), J. Burbank, W. Kasch. "Network Time Protocol Version 4: Protocol and Algorithms Specification." RFC 5905, IETF, June 2010. DOI 10.17487/RFC5905.

**Use.** Reason why send and receive timestamps come from the same device (load generator, DECISIONS.md 5.14). According to the RFC, clients on fast local networks are typically within a few hundred microseconds, with long poll intervals within a few tens of milliseconds. That is on the order of the measured differences, some of which are below one millisecond. Source Section 1, p. 4, checked by the author on 2026-11-07. Until 2026-11-03, this note and DECISIONS.md said that NTP reaches only the millisecond range, which the RFC does not say. The RFC has been updated since (most recently by RFC 9769), but not obsoleted.

**Not cited since 2026-12-02.** Section 5.1 was shortened, so the uncertainty of a synchronization with NTP no longer appears in the thesis. Both timestamps still come from one clock.

```bibtex
@techreport{mills2010ntp,
  author      = {Mills, D. and Martin, J. and Burbank, J. and Kasch, W.},
  title       = {Network Time Protocol Version 4: Protocol and Algorithms
                 Specification},
  institution = {IETF},
  number      = {RFC 5905},
  date        = {2010},
  doi         = {10.17487/RFC5905},
  langid      = {english}
}
```

### RFC 6202, long polling and streaming over HTTP

S. Loreto, P. Saint-Andre, S. Salsano, G. Wilkins. "Known Issues and Best Practices for the Use of Long Polling and Streaming in Bidirectional HTTP." RFC 6202, IETF, April 2011. DOI 10.17487/RFC6202.

**Use.** Definition and limits of long polling and HTTP streaming in the fundamentals chapter (push techniques before SSE and WebSocket).

**Checked by the author on 2026-11-30** in the RFC. Section 2.1 defines both short polling and long polling. Section 3.2 states that intermediaries are not required to forward a partial response at once and may buffer it, and that the stream has to be divided into messages at the application level because proxies may re-chunk it. Cited with these sections in Section 2.1 of the thesis.

**Located on 2026-12-16, check by the author still open.** Section 2.2 ("Graceful Degradation") states that several queued messages may be delivered in a batch within a single long poll response. This supports the wording since 2026-12-16 that a long-polling response carries one or more events (Section 2.1, Table 2.1).

```bibtex
@techreport{loreto2011longpolling,
  author      = {Loreto, S. and Saint-Andre, P. and Salsano, S. and Wilkins, G.},
  title       = {Known Issues and Best Practices for the Use of Long Polling and Streaming in Bidirectional {HTTP}},
  institution = {IETF},
  number      = {RFC 6202},
  date        = {2011-04},
  doi         = {10.17487/RFC6202},
  langid      = {english}
}
```

### RFC 9110 and RFC 9112, HTTP semantics and HTTP/1.1

R. Fielding, M. Nottingham, J. Reschke (eds.). "HTTP Semantics." RFC 9110, IETF, June 2022. DOI 10.17487/RFC9110. The same editors. "HTTP/1.1." RFC 9112, IETF, June 2022. DOI 10.17487/RFC9112.

**Use.** HTTP fundamentals on which SSE builds. Persistent connections and the recommendation to clients to limit the number of concurrent connections to a server (RFC 9112, Section 9.4).

**Checked by the author on 2026-11-30** in RFC 9110. The abstract says that the document defines the aspects of the protocol that are shared by all versions. Section 3.7 calls a gateway also a reverse proxy.

**RFC 9112 not cited since 2026-12-02.** The sections on HTTP versions and web servers were merged and shortened, so the persistent connection of HTTP/1.1 is no longer cited. RFC 9110 remains cited.

```bibtex
@techreport{fielding2022semantics,
  author      = {Fielding, R. and Nottingham, M. and Reschke, J.},
  title       = {{HTTP} Semantics},
  institution = {IETF},
  number      = {RFC 9110},
  date        = {2022-06},
  doi         = {10.17487/RFC9110},
  langid      = {english}
}

@techreport{fielding2022http11,
  author      = {Fielding, R. and Nottingham, M. and Reschke, J.},
  title       = {{HTTP/1.1}},
  institution = {IETF},
  number      = {RFC 9112},
  date        = {2022-06},
  doi         = {10.17487/RFC9112},
  langid      = {english}
}
```

### RFC 9113, HTTP/2

M. Thomson, C. Benfield (eds.). "HTTP/2." RFC 9113, IETF, June 2022. DOI 10.17487/RFC9113.

**Use.** Multiplexing several streams over one connection as the difference from HTTP/1.1 (DECISIONS.md 5.2, 5.12, fundamentals chapter).

**Located on 2026-12-16, check by the author still open.** Section 6.5.2 (`SETTINGS_MAX_CONCURRENT_STREAMS`) states that there is initially no limit and recommends a value of at least 100. Each endpoint sets the limit for the streams its peer may open, so a negotiated default of 100 is not in the RFC. Cited as `\cite[Section~6.5.2]{thomson2022http2}` in Section 2.2 of the thesis since 2026-12-16.

```bibtex
@techreport{thomson2022http2,
  author      = {Thomson, M. and Benfield, C.},
  title       = {{HTTP/2}},
  institution = {IETF},
  number      = {RFC 9113},
  date        = {2022-06},
  doi         = {10.17487/RFC9113},
  langid      = {english}
}
```

### MDN Web Docs, EventSource

Mozilla. "EventSource." *MDN Web Docs*. https://developer.mozilla.org/en-US/docs/Web/API/EventSource

**Use.** Evidence for the limit of six concurrent SSE connections per browser and domain without HTTP/2 (fundamentals chapter, DECISIONS.md 5.2). The limit is a property of browsers, not of the SSE specification. Under HTTP/2, according to MDN, server and client negotiate the number of concurrent streams (default 100). Since 2026-12-16 the thesis no longer uses this statement, because RFC 9113 Section 6.5.2 defines no default and only recommends at least 100. The stream limit is cited from the RFC.

**Checked by the author on 2026-11-30** in the online text. The limit of six connections applies per browser and domain across all tabs, and the issue is marked "Won't fix" in Chrome and Firefox. MDN itself names Stack Overflow as the origin of this statement.

```bibtex
@online{mdn-eventsource,
  author  = {{Mozilla}},
  title   = {{EventSource}},
  url     = {https://developer.mozilla.org/en-US/docs/Web/API/EventSource},
  urldate = {2026-11-03},
  langid  = {english}
}
```

## Documentation of the technologies used

Official documentation as evidence for how the components used work and are configured (fundamentals, implementation, methodology). The addresses were accessed on 2026-10-16 and checked again on 2026-11-03. Online documentation changes. The cited version is determined by the access date.

### Nginx, proxy, FastCGI and connection processing

nginx.org. "Module ngx_http_proxy_module", "Module ngx_http_fastcgi_module" and "Connection processing methods". https://nginx.org/en/docs/

**Use.** Event-driven connection processing of Nginx (fundamentals, DECISIONS.md 5.1). Buffering of responses (`proxy_buffering`, `fastcgi_buffering`, header `X-Accel-Buffering`), which must be turned off for SSE (DECISIONS.md 5.6.1).

```bibtex
@online{nginx-proxy,
  author  = {{nginx.org}},
  title   = {Module ngx\_http\_proxy\_module},
  url     = {https://nginx.org/en/docs/http/ngx_http_proxy_module.html},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{nginx-fastcgi,
  author  = {{nginx.org}},
  title   = {Module ngx\_http\_fastcgi\_module},
  url     = {https://nginx.org/en/docs/http/ngx_http_fastcgi_module.html},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{nginx-events,
  author  = {{nginx.org}},
  title   = {Connection Processing Methods},
  url     = {https://nginx.org/en/docs/events.html},
  urldate = {2026-10-16},
  langid  = {english}
}
```

### Apache HTTP Server, multi-processing modules

The Apache Software Foundation. "Multi-Processing Modules (MPMs)" and "Apache MPM event". *Apache HTTP Server Version 2.4 Documentation*.

**Use.** Process and thread models of Apache (prefork, worker, event) in the fundamentals chapter and as the reason for choosing Nginx (DECISIONS.md 5.1, 5.11).

**Checked by the author on 2026-11-30** in the documentation of the event MPM. Each child process creates a fixed number of server threads (`ThreadsPerChild`), and a dedicated listener thread per process handles the listening sockets and all sockets in the keep-alive state. Since the cut of 2026-11-30, Section 2.3 no longer describes Apache in detail, so the entry is kept for the defense.

```bibtex
@online{apache-mpm,
  author  = {{The Apache Software Foundation}},
  title   = {Multi-Processing Modules ({MPMs})},
  url     = {https://httpd.apache.org/docs/2.4/mpm.html},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{apache-event,
  author  = {{The Apache Software Foundation}},
  title   = {Apache {MPM} event},
  url     = {https://httpd.apache.org/docs/2.4/mod/event.html},
  urldate = {2026-10-16},
  langid  = {english}
}
```

### Redis, Pub/Sub

Redis Ltd. "Redis Pub/Sub." *Redis Documentation*. https://redis.io/docs/latest/develop/pubsub/

**Use.** How Redis Pub/Sub works and its delivery semantics (at most once, no storage for absent subscribers), DECISIONS.md 5.4, 5.17.

```bibtex
@online{redis-pubsub,
  author  = {{Redis Ltd.}},
  title   = {Redis {Pub/Sub}},
  url     = {https://redis.io/docs/latest/develop/pubsub/},
  urldate = {2026-10-16},
  langid  = {english}
}
```

### Redis, persistence

Redis Ltd. "Redis Persistence." *Redis Documentation*. https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/

**Use.** By default, Redis saves snapshots to disk and uses `fork()` for this, which can cause short pauses with large datasets (DECISIONS.md 5.4).

```bibtex
@online{redis-persistence,
  author  = {{Redis Ltd.}},
  title   = {Redis Persistence},
  url     = {https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### MQTT 5.0

A. Banks, E. Briggs, K. Borgendale, R. Gupta (eds.). "MQTT Version 5.0." OASIS Standard, March 7, 2019. https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html

**Use.** MQTT as the device input of Lokato in the fundamentals and design chapters. Quality of service levels (QoS 0 to 2) compared with the delivery semantics of Redis Pub/Sub. MQTT as an alternative distribution path in the discussion (DECISIONS.md 5.4).

**Long form checked on 2026-12-10 in the online text.** The specification uses MQTT only as a name and never expands it. The only long form in the document is the name of the technical committee on the title page, "OASIS Message Queuing Telemetry Transport (MQTT) TC". The abstract calls MQTT a client server publish/subscribe messaging transport protocol. The thesis therefore introduces MQTT as a messaging protocol without a long form. A long form with "Message Queuing" would also clash with the statement in Section 4.2 that MQTT provides no job queue.

```bibtex
@online{oasis2019mqtt,
  editor       = {Banks, Andrew and Briggs, Ed and Borgendale, Ken and Gupta, Rahul},
  title        = {{MQTT} Version 5.0},
  organization = {{OASIS}},
  date         = {2019-03-07},
  url          = {https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html},
  urldate      = {2026-10-18},
  langid       = {english}
}
```

### BullMQ

Taskforce.sh. *BullMQ Documentation*. https://docs.bullmq.io/

**Use.** Queue of the Node.js variant with a queue (jobs, workers, storage in Redis), DECISIONS.md 5.19. By default, BullMQ keeps completed jobs in Redis, and `removeOnComplete` removes them (DECISIONS.md 5.20).

```bibtex
@online{bullmq-docs,
  author  = {{Taskforce.sh}},
  title   = {{BullMQ} Documentation},
  url     = {https://docs.bullmq.io/},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{bullmq-auto-removal,
  author  = {{Taskforce.sh}},
  title   = {Auto-Removal of Jobs: {BullMQ} Documentation},
  url     = {https://docs.bullmq.io/guide/queues/auto-removal-of-jobs},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### Laravel, queues, broadcasting, Reverb, deployment, releases

Laravel. *Laravel 13.x Documentation*, chapters "Queues", "Broadcasting", "Laravel Reverb", "Deployment" and "Release Notes". https://laravel.com/framework/docs/13.x

**Use.** Queue worker and `block_for` (DECISIONS.md 5.19, 5.20), broadcasting through Reverb (WebSocket variant), production configuration with config, route and event caches (DECISIONS.md 5.5), support periods of the Laravel versions as the reason for Laravel 13 (DECISIONS.md 5.23).

**Checked on 2026-11-28 in the online text.** The chapter "Deployment" shows an Nginx server configuration that passes requests to PHP-FPM (`fastcgi_pass` to a `php-fpm` socket) and recommends caching configuration, events, routes and views in production. The chapter "Laravel Reverb" starts the WebSocket server as its own long-running process with `php artisan reverb:start`. Use, `laravel-deployment` for Nginx with PHP-FPM as the documented server setup of Laravel and for the caches, `laravel-reverb` for WebSockets as a separate process. Neither chapter says how Laravel is usually operated in practice.

```bibtex
@online{laravel-queues,
  author  = {{Laravel}},
  title   = {Queues: Laravel 13.x Documentation},
  url     = {https://laravel.com/framework/docs/13.x/queues},
  urldate = {2026-11-03},
  langid  = {english}
}

@online{laravel-broadcasting,
  author  = {{Laravel}},
  title   = {Broadcasting: Laravel 13.x Documentation},
  url     = {https://laravel.com/framework/docs/13.x/broadcasting},
  urldate = {2026-11-03},
  langid  = {english}
}

@online{laravel-reverb,
  author  = {{Laravel}},
  title   = {Laravel Reverb: Laravel 13.x Documentation},
  url     = {https://laravel.com/framework/docs/13.x/reverb},
  urldate = {2026-11-03},
  langid  = {english}
}

@online{laravel-deployment,
  author  = {{Laravel}},
  title   = {Deployment: Laravel 13.x Documentation},
  url     = {https://laravel.com/framework/docs/13.x/deployment},
  urldate = {2026-11-03},
  langid  = {english}
}

@online{laravel-releases,
  author  = {{Laravel}},
  title   = {Release Notes: Laravel 13.x Documentation},
  url     = {https://laravel.com/framework/docs/13.x/releases},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### Versions of Node.js and PHP

OpenJS Foundation. "Node.js Releases". https://nodejs.org/en/about/previous-releases. The PHP Group. "Supported Versions". https://www.php.net/supported-versions.php

**Use.** Release dates and support status of the measured versions (DECISIONS.md 5.26). On 2026-10-27, the cutoff date of the version rule, the release page listed Node.js 26 as "Current" and Node.js 22 and 24 as LTS. On 2026-11-03, it also lists Node.js 26 as LTS. According to php.net, PHP 8.5 has active support until 2027-12-31 and security fixes until 2029-12-31, PHP 8.4 until 2026-12-31 and 2028-12-31 respectively.

```bibtex
@online{nodejs-releases,
  author  = {{OpenJS Foundation}},
  title   = {Node.js Releases},
  url     = {https://nodejs.org/en/about/previous-releases},
  urldate = {2026-10-27},
  langid  = {english}
}

@online{php-supported-versions,
  author  = {{The PHP Group}},
  title   = {Supported Versions},
  url     = {https://www.php.net/supported-versions.php},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### PHP-FPM and the official PHP image

The PHP Group. "FastCGI Process Manager (FPM)" and "Configuration". *PHP Manual*. Docker Official Images. "php" (image documentation).

**Use.** Process model of PHP-FPM, pool configuration (`pm`, `pm.max_children`, `ping.path`), DECISIONS.md 5.5. Recommendation of the official image to use `php.ini-production` in production (DECISIONS.md 5.5).

**Checked on 2026-11-28 in the online text.** The manual page "FastCGI Process Manager (FPM)" calls FPM "a primary PHP FastCGI implementation" with features useful for heavily loaded sites. It does not say how common PHP-FPM is in practice, so the thesis does not write that it is the usual or dominant way to run PHP.

```bibtex
@online{php-fpm,
  author  = {{The PHP Group}},
  title   = {{FastCGI} Process Manager ({FPM})},
  url     = {https://www.php.net/manual/en/install.fpm.php},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{php-fpm-config,
  author  = {{The PHP Group}},
  title   = {{FPM} Configuration},
  url     = {https://www.php.net/manual/en/install.fpm.configuration.php},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{docker-php-image,
  author  = {{Docker Official Images}},
  title   = {php: Docker Official Image Documentation},
  url     = {https://github.com/docker-library/docs/blob/master/php/README.md},
  urldate = {2026-10-16},
  langid  = {english}
}
```

### PHP built-in web server

The PHP Group. "Built-in web server". *PHP Manual*.

**Use.** Until 2026-06-04, the Lokato backend ran on the Raspberry Pi with `php artisan serve`, which starts this server. Since then, Lokato runs behind Nginx on PHP-FPM (DECISIONS.md 5.5).

**Not cited since 2026-12-17.** Section 1.1 now starts from the current setup of Lokato with PHP-FPM and no longer refers to the built-in server.

**Checked on 2026-12-09 in the online text.** The manual describes the server as designed to aid application development and says that it should not be used on a public network. It runs only one single-threaded process, so applications stall while a request is blocked. As of PHP 7.4.0, it can fork several workers if the environment variable `PHP_CLI_SERVER_WORKERS` is set. The thesis claims no more than these statements.

```bibtex
@online{php-builtin-server,
  author  = {{The PHP Group}},
  title   = {Built-in Web Server},
  url     = {https://www.php.net/manual/en/features.commandline.webserver.php},
  urldate = {2026-12-09},
  langid  = {english}
}
```

### Linux man page fork(2), separate memory spaces of processes

The Linux man-pages project. "fork(2)." *Linux Manual Pages*. https://man7.org/linux/man-pages/man2/fork.2.html

**Use.** Processes do not share memory, which is why every PHP-FPM worker keeps its own state and its own Redis subscription (fundamentals, 2.5 and 2.6, DECISIONS.md 5.4).

**Checked on 2026-11-29 in the online text.** Section DESCRIPTION: "The child process and the parent process run in separate memory spaces." Memory writes of one process do not affect the other. That PHP-FPM creates its workers with fork is not stated on this page, so the thesis cites fork(2) only for the separate memory spaces of processes.

```bibtex
@online{linux-fork,
  author  = {{The Linux man-pages project}},
  title   = {fork(2): Linux Manual Page},
  url     = {https://man7.org/linux/man-pages/man2/fork.2.html},
  urldate = {2026-11-29},
  langid  = {english}
}
```

### Symfony and Mercure

Symfony SAS. "Pushing Data to Clients Using the Mercure Protocol." *Symfony Documentation*. https://symfony.com/doc/current/mercure.html. Mercure project. "Install the Mercure.rocks hub." https://mercure.rocks/docs/getting-started/installation

**Use.** Reason why no Symfony variant is measured (DECISIONS.md 5.23). Symfony transmits push messages through Mercure. The long-lived SSE connections are held by a separate hub server, delivered as a Go program or a Caddy module. A Symfony variant would therefore not measure the push path in PHP.

**Additional from the proposal.** Symfony. "Events and Event Listeners." *Symfony Documentation*. https://symfony.com/doc/current/event_dispatcher.html (the address of the component documentation named in the proposal redirects there). The documentation describes the EventDispatcher as an implementation of the Mediator and Observer patterns, through which components of an application communicate by events. Evidence that the EventDispatcher is a mechanism within one process and offers no path to the client (DECISIONS.md 5.23).

```bibtex
@online{symfony-eventdispatcher,
  author  = {{Symfony SAS}},
  title   = {Events and Event Listeners},
  url     = {https://symfony.com/doc/current/event_dispatcher.html},
  urldate = {2026-10-17},
  langid  = {english}
}

@online{symfony-mercure,
  author  = {{Symfony SAS}},
  title   = {Pushing Data to Clients Using the Mercure Protocol},
  url     = {https://symfony.com/doc/current/mercure.html},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{mercure-hub,
  author  = {{Mercure}},
  title   = {Install the {Mercure.rocks} Hub},
  url     = {https://mercure.rocks/docs/getting-started/installation},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### Ratchet and ReactPHP

Chris Boden et al. *Ratchet Documentation*. http://socketo.me/docs/. ReactPHP project. *ReactPHP*. https://reactphp.org/

**Use.** Event-driven WebSocket server of the minimal PHP variant, based on the ReactPHP event loop (fundamentals, implementation).

```bibtex
@online{ratchet-docs,
  author  = {{Ratchet}},
  title   = {Ratchet Documentation},
  url     = {http://socketo.me/docs/},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{reactphp,
  author  = {{ReactPHP}},
  title   = {{ReactPHP}: Event-Driven, Non-Blocking {I/O} with {PHP}},
  url     = {https://reactphp.org/},
  urldate = {2026-10-16},
  langid  = {english}
}
```

### Node.js, Express and ws

Node.js Project. "The Node.js Event Loop." *Node.js Learn*. Node.js Project. "Don't Block the Event Loop (or the Worker Pool)." *Node.js Learn*. Node.js Project. "HTTP." *Node.js API documentation*. Express. "Production Best Practices: Performance and Reliability." ws. *ws: a Node.js WebSocket library* (README).

**Use.** Event loop of Node.js (fundamentals). By default a single JavaScript thread is used (section "What is the Event Loop?", first sentence). That a Node.js process therefore uses only one CPU core for JavaScript is a conclusion of this thesis and is not stated on the page (DECISIONS.md 5.6). Production operation of Express with `NODE_ENV=production` (DECISIONS.md 5.5). WebSocket library of the Node.js variants.

**Checked on 2026-11-29 in the online text.** "Don't Block the Event Loop (or the Worker Pool)" calls a thread blocked when it takes a long time to execute a callback and says that "while a thread is blocked working on behalf of one client, it cannot handle requests from any other clients". Use, the consequence of a long computation on the event loop (fundamentals, 2.5 and 2.7). The API page "HTTP" describes the `http` module, "containing both a client and server". Use, what the `http` module of the minimal Node.js variants provides (2.7).

```bibtex
@online{nodejs-event-loop,
  author  = {{Node.js Project}},
  title   = {The {Node.js} Event Loop},
  url     = {https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick},
  urldate = {2026-11-03},
  langid  = {english}
}

@online{express-production,
  author  = {{Express}},
  title   = {Production Best Practices: Performance and Reliability},
  url     = {https://expressjs.com/en/advanced/best-practice-performance/},
  urldate = {2026-11-03},
  langid  = {english}
}

@online{ws-library,
  author  = {{ws}},
  title   = {ws: A {Node.js} {WebSocket} Library},
  url     = {https://github.com/websockets/ws},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{nodejs-dont-block,
  author  = {{Node.js Project}},
  title   = {Don't Block the Event Loop (or the Worker Pool)},
  url     = {https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop},
  urldate = {2026-11-29},
  langid  = {english}
}

@online{nodejs-http,
  author  = {{Node.js Project}},
  title   = {{HTTP}: {Node.js} Documentation},
  url     = {https://nodejs.org/api/http.html},
  urldate = {2026-11-29},
  langid  = {english}
}
```

### k6 and xk6-sse

Grafana Labs. *Grafana k6 Documentation*. https://grafana.com/docs/k6/latest/. Pierrick Hymbert. *xk6-sse: A k6 extension for Server-Sent Events*. https://github.com/phymbert/xk6-sse

**Use.** Load tool, virtual users, metrics and summary export (methodology). SSE client of the measurement (DECISIONS.md 3).

```bibtex
@online{k6-docs,
  author  = {{Grafana Labs}},
  title   = {Grafana k6 Documentation},
  url     = {https://grafana.com/docs/k6/latest/},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{xk6-sse,
  author  = {Hymbert, Pierrick},
  title   = {xk6-sse: A k6 Extension for {Server-Sent} Events},
  url     = {https://github.com/phymbert/xk6-sse},
  urldate = {2026-10-16},
  langid  = {english}
}
```

### Linux cgroup v2 and docker stats

The Linux Kernel Documentation. "Control Group v2." https://docs.kernel.org/admin-guide/cgroup-v2.html. Docker Inc. "docker container stats." *Docker Docs*. https://docs.docker.com/reference/cli/docker/container/stats/

**Use.** Resource measurement from `cpu.stat`, `memory.current` and `memory.stat` (DECISIONS.md 5.16, `tools/resource-sampler`). Definition of the working set as in `docker stats` (memory minus `inactive_file`). The memory controller must be enabled, otherwise no `memory.` interface files exist in the child cgroups and memory limits cannot be set (section "Controlling Controllers", subsection "Enabling and Disabling", DECISIONS.md 5.14).

**Checked on 2026-11-18 in the online text.** `memory.peak` is "the max memory usage recorded for the cgroup and its descendants since either the creation of the cgroup or the most recent reset" (section on the memory interface files). It counts memory usage like `memory.current`, including the page cache, and is therefore not a peak of the working set. Use, the exact peak according to the kernel that is reported in addition to the sampled values (DECISIONS.md 5.16).

```bibtex
@online{kernel-cgroup-v2,
  author  = {{The Linux Kernel Documentation}},
  title   = {Control Group v2},
  url     = {https://docs.kernel.org/admin-guide/cgroup-v2.html},
  urldate = {2026-10-16},
  langid  = {english}
}

@online{docker-stats,
  author  = {{Docker Inc.}},
  title   = {docker container stats},
  url     = {https://docs.docker.com/reference/cli/docker/container/stats/},
  urldate = {2026-10-16},
  langid  = {english}
}
```

### Docker Compose

Docker Inc. "Define Services in Docker Compose." *Docker Docs*. https://docs.docker.com/reference/compose-file/services/

**Use.** Healthcheck with `start_period` and `start_interval`, available from Compose 2.20.2 (DECISIONS.md 5.18). `cgroup_parent` for the shared slice of a variant (DECISIONS.md 5.6.2).

```bibtex
@online{docker-compose-services,
  author  = {{Docker Inc.}},
  title   = {Define Services in {Docker Compose}},
  url     = {https://docs.docker.com/reference/compose-file/services/},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### systemd, resource control

The systemd Project. "systemd.resource-control." *systemd Manual*. https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control.html

**Use.** `CPUQuota`, `MemoryMax` and `MemorySwapMax` as the implementation of the shared budget per variant (DECISIONS.md 5.6.2).

```bibtex
@online{systemd-resource-control,
  author  = {{The systemd Project}},
  title   = {systemd.resource-control: Resource Control Unit Settings},
  url     = {https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control.html},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### Raspberry Pi, throttling status and kernel

Raspberry Pi Ltd. "Raspberry Pi OS" (section `vcgencmd`) and "config.txt" (section `kernel`). *Raspberry Pi Documentation*. https://www.raspberrypi.com/documentation/computers/

**Use.** Meaning of the throttling status from `vcgencmd get_throttled` as a validity criterion of a run (DECISIONS.md 5.14). On the Pi 5, the firmware loads `kernel_2712.img` with 16 KB pages by default, and `kernel=kernel8.img` selects the common 64-bit kernel (DECISIONS.md 5.10). The page does not state explicitly that this kernel uses 4 KB pages. That was measured on the Pi (DECISIONS.md 5.10).

```bibtex
@online{raspberrypi-os,
  author  = {{Raspberry Pi Ltd}},
  title   = {Raspberry {Pi} {OS}: Raspberry {Pi} Documentation},
  url     = {https://www.raspberrypi.com/documentation/computers/os.html},
  urldate = {2026-11-03},
  langid  = {english}
}

@online{raspberrypi-config,
  author  = {{Raspberry Pi Ltd}},
  title   = {config.txt: Raspberry {Pi} Documentation},
  url     = {https://www.raspberrypi.com/documentation/computers/config_txt.html},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### Pusher Channels protocol

Pusher Ltd. "Pusher Channels Protocol." *Pusher Channels Documentation*. https://pusher.com/docs/channels/library_auth_reference/pusher-websockets-protocol/

**Use.** Protocol that Laravel Reverb speaks over WebSocket. After the handshake, the server sends `pusher:connection_established`, and then the client subscribes to a channel with `pusher:subscribe`. This is why the subscription is not part of the measured connection setup for Reverb (DECISIONS.md 5.15).

```bibtex
@online{pusher-protocol,
  author  = {{Pusher Ltd.}},
  title   = {Pusher Channels Protocol},
  url     = {https://pusher.com/docs/channels/library_auth_reference/pusher-websockets-protocol/},
  urldate = {2026-11-03},
  langid  = {english}
}
```

### OPcache

The PHP Group. "Runtime Configuration" (OPcache). *PHP Manual*. https://www.php.net/manual/en/opcache.configuration.php

**Use.** Settings `opcache.enable` and `opcache.enable_cli`. The value is recorded for PHP-FPM, and the long-running CLI processes run without OPcache (DECISIONS.md 5.16).

```bibtex
@online{php-opcache,
  author  = {{The PHP Group}},
  title   = {{OPcache} Runtime Configuration},
  url     = {https://www.php.net/manual/en/opcache.configuration.php},
  urldate = {2026-11-03},
  langid  = {english}
}
```

## Technical reference documentation (debugging and monitoring comparison)

Official tool documentation as evidence for the comparison in DECISIONS.md 5.13.

### Node.js, debugger and inspector

Node.js project. "Debugger" and "Inspector", *Node.js API documentation*. https://nodejs.org/api/debugger.html

**Use.** The step debugger (`--inspect`, V8 Inspector or Chrome DevTools protocol) is part of the Node.js core.

```bibtex
@online{nodejs-debugger,
  author  = {{Node.js Project}},
  title   = {Debugger: {N}ode.js {API} Documentation},
  url     = {https://nodejs.org/api/debugger.html},
  urldate = {2026-08-25},
  langid  = {english}
}
```

### Xdebug, installation

Derick Rethans. *Xdebug Documentation, Installation*. https://xdebug.org/docs/install

**Use.** Xdebug is a separate PECL extension and does not ship with PHP.

```bibtex
@online{xdebug-install,
  author  = {Rethans, Derick},
  title   = {Xdebug Documentation: Installation},
  url     = {https://xdebug.org/docs/install},
  urldate = {2026-08-25},
  langid  = {english}
}
```

---

## Sustainability

### United Nations (2015), 2030 Agenda and Sustainable Development Goals

United Nations General Assembly. "Transforming our World: The 2030 Agenda for Sustainable Development." Resolution A/RES/70/1, adopted in September 2015. https://sdgs.un.org/2030agenda

**Use.** Connection of the thesis to the Sustainable Development Goals (SDG 9 and 12) in the introduction and discussion, as required in the course WIA4SE (part 5). SDG 11 was dropped on 2026-12-10, because its link ran only through Lokato, which the thesis does not measure.

**Goals and targets checked on 2026-12-10** on the goal pages of sdgs.un.org, which reproduce the targets of the resolution. The title of Goal 9 is "Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation". Target 9.1 asks for quality, reliable, sustainable and resilient infrastructure, and target 9.4 for upgrading infrastructure to make it sustainable, with increased resource-use efficiency. The title of Goal 12 is "Ensure sustainable consumption and production patterns", and target 12.2 asks for the sustainable management and efficient use of natural resources. The short forms "SDG 9 on sustainable infrastructure" and "SDG 12 on sustainable consumption and production" in Sections 1.5 and 7.7 are therefore covered. The precise link of the thesis is targets 9.4 and 12.2, resource efficiency through CPU time and memory per client.

```bibtex
@online{un2015agenda,
  author  = {{United Nations General Assembly}},
  title   = {Transforming our World: The 2030 Agenda for Sustainable Development},
  note    = {Resolution A/RES/70/1},
  date    = {2015},
  url     = {https://sdgs.un.org/2030agenda},
  urldate = {2026-10-18},
  langid  = {english}
}
```

---

## Proposals, not read yet (as of 2026-11-03)

The metadata of these sources are confirmed through Crossref unless noted otherwise. The content comes from the abstracts. **CHECK BY HAND.** Read all sources here in the original first, then either move them to the matching section or delete them. None of them is cited unread.

### Pimentel & Nickerson (2012), WebSocket versus polling

**Content (per abstract).** Measures the one-way latency of sensor data at 4 Hz over WebSocket, HTTP polling and long polling.

**Intended for.** Related work, real time on the web. Peer-reviewed predecessor of a latency measurement for WebSocket, without SSE and without comparing languages.

```bibtex
@article{pimentel2012websocket,
  author       = {Pimentel, Victoria and Nickerson, Bradford G.},
  title        = {Communicating and Displaying Real-Time Data with {WebSocket}},
  journaltitle = {IEEE Internet Computing},
  volume       = {16},
  number       = {4},
  pages        = {45--53},
  date         = {2012},
  doi          = {10.1109/MIC.2012.64},
  langid       = {english}
}
```

### Mytkowicz, Diwan, Hauswirth & Sweeney (2009), measurement bias from the setup

**Content (per abstract).** Seemingly innocuous aspects of an experimental setup can lead to wrong conclusions (measurement bias).

**Intended for.** Methodology and threats to internal validity. Fits the finding that the healthcheck distorted the CPU time of Redis (DECISIONS.md 5.18).

```bibtex
@inproceedings{mytkowicz2009wrong,
  author    = {Mytkowicz, Todd and Diwan, Amer and Hauswirth, Matthias and Sweeney, Peter F.},
  title     = {Producing Wrong Data Without Doing Anything Obviously Wrong!},
  booktitle = {Proceedings of the 14th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)},
  pages     = {265--276},
  date      = {2009},
  doi       = {10.1145/1508244.1508275},
  langid    = {english}
}
```

### Barrett et al. (2017), warm-up of virtual machines

**Content (per abstract).** Even small, deterministic benchmarks often fail to reach a steady state of peak performance on common virtual machines, at most 43.5% of the studied pairs do so consistently.

**Intended for.** Threats to internal validity. The 5 warm-up runs assume a steady state. Relevant for Node.js with the V8 JIT. The paper covers microbenchmarks, so the transfer would be a conclusion of this thesis. Full text freely available.

```bibtex
@article{barrett2017warmup,
  author       = {Barrett, Edd and Bolz-Tereick, Carl Friedrich and Killick, Rebecca and Mount, Sarah and Tratt, Laurence},
  title        = {Virtual Machine Warmup Blows Hot and Cold},
  journaltitle = {Proceedings of the ACM on Programming Languages},
  volume       = {1},
  number       = {OOPSLA},
  pages        = {1--27},
  date         = {2017},
  doi          = {10.1145/3133876},
  langid       = {english}
}
```

### Papadopoulos et al. (2021), principles of reproducible measurements (optional)

**Content (per abstract).** Eight methodological principles for performance measurements in the cloud and a literature review of how well they are followed.

**Intended for.** Methodology, if a more recent framework is wanted next to Georges et al. and Kalibera & Jones. It concerns the cloud, not a single test server.

```bibtex
@article{papadopoulos2021methodological,
  author       = {Papadopoulos, Alessandro Vittorio and Versluis, Laurens and Bauer, Andre and Herbst, Nikolas and von Kistowski, Joakim and Ali-Eldin, Ahmed and Abad, Cristina L. and Amaral, Jose Nelson and T{\r{u}}ma, Petr and Iosup, Alexandru},
  title        = {Methodological Principles for Reproducible Performance Evaluation in Cloud Computing},
  journaltitle = {IEEE Transactions on Software Engineering},
  volume       = {47},
  number       = {8},
  pages        = {1528--1543},
  date         = {2021},
  doi          = {10.1109/TSE.2019.2927908},
  langid       = {english}
}
```

### Johnston et al. (2018), single board computers as servers

**Content (per abstract).** Current single board computers such as the Raspberry Pi can run mainstream operating systems and workloads and are cheap and low-power, for example for edge and fog computing.

**Intended for.** Test environment and external validity. Explains why the Pi is a realistic small server. Full text freely available.

```bibtex
@article{johnston2018commodity,
  author       = {Johnston, Steven J. and Basford, Philip J. and Perkins, Colin S. and Herry, Herry and Tso, Fung Po and Pezaros, Dimitrios and Mullins, Robert D. and Yoneki, Eiko and Cox, Simon J. and Singer, Jeremy},
  title        = {Commodity Single Board Computer Clusters and Their Applications},
  journaltitle = {Future Generation Computer Systems},
  volume       = {89},
  pages        = {201--212},
  date         = {2018},
  doi          = {10.1016/j.future.2018.06.048},
  langid       = {english}
}
```

### Found and not proposed

Low visibility or little relevance. They do show that related measurements exist and should be known when wording the gap.

- Fernando & Engel (2025). WebSocket libraries on Node.js and Go, up to 1,000 clients with broadcast latency. *Sinkron*, 9(4), 2051–2060. DOI 10.33395/sinkron.v9i4.15266.
- Sanjaya & Wibhowo (2026). Real-time architectures on the ESP32, including WebSocket and MQTT with SSE. *SISFORMA*, 13(1), 86–92. DOI 10.24167/sisforma.v13i1.15565.
- "Node.js or PHP?" (2023). Compares sorting algorithms, no network load. *Issues in Information Systems*. DOI 10.48009/1_iis_2023_128.
- Shuang & Feng (2013). Polling, long polling, HTTP streaming and WebSocket on Java servers. *Journal of Software*, 8(10), 2644–2651. DOI 10.4304/jsw.8.10.2644-2651. HTTP streaming is not counted as SSE here.
- Raab (2017). Master's thesis, FH Hagenberg, on integrating a Node.js real-time service into a PHP CMS. The original PDF could not be accessed, so the metadata and content are not confirmed.

## Overview, source per decision

| DECISIONS.md | Decision | Source(s) |
| ------------ | -------- | --------- |
| Related work | Concurrency models of servers | Lauer & Needham (1979), Welsh et al. (2001), von Behren et al. (2003), Pariag et al. (2007) |
| Related work | PHP and Node.js | Tilkov & Vinoski (2010), Lei, Ma & Tan (2014), Chaniotis et al. (2015), Mufid et al. (2024), Van Berkel & Ali (2021), Thirunavukkarasu et al. (2018) |
| Related work | PHP real-time servers | Tsindeliani et al. (2022) |
| Related work | SSE and WebSocket compared | Słodziak & Nowak (2016), Appelqvist & Örnmyr (2017), Bigestans (2014), Fladvad & Khans (2021), Van de Vyvere et al. (2020) |
| Related work | Real time on the web, messaging | Murley et al. (2021), Hohpe & Woolf (2003) |
| 5.18 | Fixing hypotheses in advance | Kerr (1998) |
| 5.8 | k6 run as the unit of analysis | Hurlbert (1984) |
| 5.8 | Mean per run as the test statistic | Widrow & Kollár (2008) |
| 5.8 | Wilcoxon signed-rank test (paired) | Wilcoxon (1945), Arcuri & Briand (2014) |
| 5.8 | Symmetry assumption of the Wilcoxon test, Hodges-Lehmann estimator, sign test | Hodges & Lehmann (1963), NIST Dataplot (signed rank test). Hollander, Wolfe & Chicken replaced on 2026-11-16 |
| 5.8 | Independence of the paired differences as an assumption of the test | NIST Dataplot (signed rank test). The serial dependence itself is a finding of this thesis |
| 5.8 | Mann-Whitney U test (replaced) | Mann & Whitney (1947) |
| 5.8 | Cliff's delta and thresholds | Cliff (1993), Romano et al. (2006), see also Vargha & Delaney (2000) |
| 5.8 | Rank-biserial correlation (paired) | Kerby (2014) |
| 5.8 | Bootstrap confidence interval | Efron & Tibshirani (1993) |
| 5.8 | Reporting confidence intervals of the median difference | Hoefler & Belli (2015, rule 5), in addition to Efron & Tibshirani (1993) |
| 5.8 | Holm correction per family | Holm (1979) |
| 5.8 | Reporting tail latencies | Dean & Barroso (2013) |
| 5.8 | Reporting median and percentiles in addition to the mean | Hoefler & Belli (2015, rule 8), in addition to Dean & Barroso (2013) |
| 5.8 | Not assuming a normal distribution | Hoefler & Belli (2015, rule 6). The test itself rests on the paired design and on Wilcoxon (1945) |
| 5.8, 5.9 | Validity framework | Wohlin et al. (2024) |
| 5.9 | Warm-up, number of repetitions from a pilot | Georges et al. (2007), Kalibera & Jones (2013) |
| 5.9 | No stopping after interim analysis | Armitage et al. (1969) |
| 5.14 | Timestamps from the same device | RFC 5905 |
| 5.17 | Latency limit in the saturation criterion | Nielsen (1993) |
| External validity | Overhead of Docker (not cited since 2026-12-16) | Felter et al. (2015) |
| Construct validity | Definition of WebSocket and SSE | RFC 6455, WHATWG HTML Living Standard |
| 5.13 | Debugger and profiler built in or additional installation | Node.js documentation, Xdebug documentation |
| Fundamentals | Polling, long polling, streaming | RFC 6202 |
| Introduction, discussion | Connection to the Sustainable Development Goals | United Nations (2015) |
| 5.2, 5.12 | HTTP/1.1, HTTP/2, connection limit in the browser | RFC 9110, RFC 9112, RFC 9113, MDN EventSource |
| 5.1, 5.11 | Nginx event-driven, Apache MPMs | Nginx documentation, Apache documentation |
| 5.6.1 | Buffering in the front proxy turned off for SSE | Nginx documentation (proxy, FastCGI) |
| 5.4, 5.17 | Delivery semantics of Redis Pub/Sub | Redis documentation |
| 5.4 | MQTT as the device input of Lokato, quality of service levels, MQTT as an alternative distribution path | OASIS MQTT 5.0 |
| 5.4 | Push through a broker instead of polling | Fowler (2017), Hohpe & Woolf (2003), RFC 6202 |
| 5.5 | Production operation (php.ini, Laravel caches, `NODE_ENV`) | PHP image documentation, Laravel Deployment, Express Production Best Practices |
| 5.5 | PHP-FPM process model and pool configuration | PHP manual (FPM) |
| 5.19, 5.20 | Queues (BullMQ, Laravel Queue, `block_for`) | BullMQ documentation, Laravel Queues |
| 5.16 | Resource measurement through cgroup v2, working set | Kernel documentation cgroup v2, Docker documentation `docker stats` |
| 3, 5.9 | Load tool k6 and xk6-sse | k6 documentation, xk6-sse |
| 5.9, 5.10 | Staggered connection setup, connection storm after a restart (automatic reconnection of EventSource) | WHATWG Server-Sent Events, k6 documentation |
| 5.23 | Laravel 13 instead of 12 (support period) | Laravel Release Notes |
| 5.26 | Versions by release date | Node.js Releases, PHP Supported Versions, Laravel Release Notes |
| 5.23 | No Symfony variant | Symfony EventDispatcher and Mercure, Mercure hub |
| Fundamentals | Request-response model, event-based integration | Fielding (2000), Fowler (2017), Hohpe & Woolf (2003) |
| Related work | Event-driven architecture (modularity, challenges, performance models) | Lazzari & Farias (2023), Laigner et al. (2026), Woodside (2021) |
| 5.13, 5.22 | Debugging and monitoring, maintainability | Laigner et al. (2026), Lazzari & Farias (2023) |
| 5.4 | Persistence of Redis | Redis documentation (persistence) |
| 5.6.2 | Budget per variant through systemd slices | systemd.resource-control, Docker Compose |
| 5.10, 5.14 | Throttling status of the Pi, kernel and page size | Raspberry Pi documentation |
| 5.15 | Subscription of Reverb not part of the connection setup | Pusher Channels protocol |
| 5.16 | OPcache in PHP-FPM and in CLI processes | PHP manual (OPcache) |
| 5.18 | Healthcheck only during startup | Docker Compose |
| 5.20 | BullMQ removes completed jobs | BullMQ documentation (auto-removal) |
