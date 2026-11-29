+++
title = "CAVE: Concurrency-Aware Graph Processing on SSDs"
date = 2024-05-29
authors = ["Tarikul Islam Papon", "Taishan Chen", "Shuo Zhang", "Manos Athanassoulis"]
description = "An out-of-core graph processing engine that exploits SSD parallelism by issuing independent graph I/O requests concurrently."

[extra]
venue = "Proceedings of the ACM on Management of Data, 2(3), Article 125 (SIGMOD 2024)"
venue_short = "SIGMOD 2024"
featured = true
topics = ["Graph Processing", "Storage Systems", "SSD Parallelism"]
paper_url = "https://doi.org/10.1145/3654928"
pdf_url = "https://cs-people.bu.edu/papon/pdfs/paper-sigmod24-cave.pdf"
code_url = "https://github.com/BU-DiSC/CAVE"
slides_url = "https://cs-people.bu.edu/mathan/publications/slides/sigmod24-papon-CAVE-slides.pdf"
poster_url = "https://cs-people.bu.edu/mathan/publications/posters/sigmod24-papon-poster.pdf"
+++

## Overview

When a graph is too large to fit in memory, processing performance depends on how efficiently the system reads it from storage. CAVE exploits the SSD's internal parallelism rather than relying only on sequential access.

## How CAVE uses SSD parallelism

CAVE looks for independent reads at two levels: within a subgraph, where several vertices can be visited in parallel, and across subgraphs, where separate regions can be processed concurrently. The engine stores adjacency lists in blocks and uses a concurrent cache pool so that multiple workers can access those blocks while traversing the graph.

## Evaluation

The paper evaluates five graph algorithms on three SSDs. In those experiments, CAVE achieved speedups of up to an order of magnitude over Mosaic and GridGraph, and up to three orders of magnitude over GraphChi.
