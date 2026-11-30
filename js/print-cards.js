/* =========================================================
   TOMBOLA STUDENTATO 1 — CHRISTMAS EDITION
   js/print-cards.js

   Generates and downloads a printable A4 Landscape PDF
   containing all 100 cards from TOMBOLA_CARDS in a
   2-column × 3-row layout (6 cards per page, 17 pages).
========================================================= */

"use strict";

(function () {
    function generateTombolaCardsPdf() {
        if (!Array.isArray(window.TOMBOLA_CARDS) && typeof TOMBOLA_CARDS === "undefined") {
            alert("Cards data (TOMBOLA_CARDS) is not loaded.");
            return;
        }

        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert("PDF library failed to load. Check your internet connection.");
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a4"
        });

        // A4 Landscape dimensions in mm: 297 × 210
        const pageW = 297;
        const pageH = 210;
        const margin = 6;
        const gapX = 4;
        const gapY = 4;
        const colsPerPage = 2;
        const rowsPerPage = 3;
        const cardsPerPage = colsPerPage * rowsPerPage;

        const cardW = (pageW - margin * 2 - gapX * (colsPerPage - 1)) / colsPerPage;
        const cardH = (pageH - margin * 2 - gapY * (rowsPerPage - 1)) / rowsPerPage;

        const deck = TOMBOLA_CARDS;

        deck.forEach((card, index) => {
            if (index > 0 && index % cardsPerPage === 0) {
                doc.addPage("a4", "landscape");
            }

            const slot = index % cardsPerPage;
            const slotRow = Math.floor(slot / colsPerPage);
            const slotCol = slot % colsPerPage;

            const x = margin + slotCol * (cardW + gapX);
            const y = margin + slotRow * (cardH + gapY);

            drawSingleCard(doc, card, x, y, cardW, cardH);
        });

        doc.save("tombola-cards-1-100.pdf");
    }

    function drawSingleCard(doc, card, x, y, w, h) {
        const pad = 2;
        const headerH = 6.5;

        // Outer card border
        doc.setDrawColor(18, 60, 43); // #123c2b
        doc.setLineWidth(0.55);
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(x, y, w, h, 1.5, 1.5, "FD");

        // Header label (left)
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(18, 60, 43);
        doc.text("TOMBOLA STUDENTATO 1 · CHRISTMAS EDITION", x + pad, y + 4.6);

        // Card number badge (right)
        const badgeText = `CARD #${String(card.id).padStart(2, "0")}`;
        const badgeW = 21;
        const badgeH = 4.6;
        const badgeX = x + w - pad - badgeW;
        const badgeY = y + 1.2;

        doc.setFillColor(18, 60, 43);
        doc.roundedRect(badgeX, badgeY, badgeW, badgeH, 0.8, 0.8, "F");
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(8);
        doc.text(badgeText, badgeX + badgeW / 2, badgeY + 3.3, { align: "center" });

        // 3 × 9 Number Grid
        const gridX = x + pad;
        const gridY = y + headerH;
        const gridW = w - pad * 2;
        const gridH = h - headerH - pad;
        const cellW = gridW / 9;
        const cellH = gridH / 3;

        doc.setLineWidth(0.35);
        doc.setDrawColor(40, 66, 54);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(15);

        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 9; c++) {
                const cx = gridX + c * cellW;
                const cy = gridY + r * cellH;
                const val = card.rows[r][c];

                if (val === null) {
                    doc.setFillColor(238, 243, 239); // subtle empty cell tint
                    doc.rect(cx, cy, cellW, cellH, "FD");
                } else {
                    doc.setFillColor(255, 255, 255);
                    doc.rect(cx, cy, cellW, cellH, "FD");
                    doc.setTextColor(22, 36, 29);
                    doc.text(String(val), cx + cellW / 2, cy + cellH / 2 + 1.8, {
                        align: "center"
                    });
                }
            }
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const btn = document.getElementById("downloadCardsPdfButton");
        if (!btn) return;

        btn.addEventListener("click", () => {
            const titleEl = btn.querySelector(".menu-card-title");
            const originalTitle = titleEl ? titleEl.textContent : "";

            btn.disabled = true;
            if (titleEl) titleEl.textContent = "GENERATING PDF...";

            // Yield briefly so the UI updates before building all 17 pages
            setTimeout(() => {
                try {
                    generateTombolaCardsPdf();
                } finally {
                    btn.disabled = false;
                    if (titleEl) titleEl.textContent = originalTitle;
                }
            }, 30);
        });
    });
})();
