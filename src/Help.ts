const help = {
    de: `<h3>Spielziel und Spielregeln</h3>
<p>Starte über das Menü ein neues Spiel. Nach einem Game Over kannst du, falls verfügbar, die aktuelle Stufe erneut starten.</p>
<p>Zerstöre alle farbigen Steine, um die nächste Stufe zu erreichen. Goldene Steine sind unzerstörbar. Graue (silberne) Steine benötigen mindestens zwei Treffer.</p>
<p>Manchmal fällt nach dem Zerstören eines farbigen Steins ein Bonus herunter. Fange ihn mit dem Schläger auf, um ihn zu aktivieren:</p>
<ul>
<li><strong>L (rot):</strong> aktiviert den Laser.</li>
<li><strong>C (grün):</strong> fängt den Ball für kurze Zeit auf dem Schläger.</li>
<li><strong>E (blau):</strong> verbreitert den Schläger.</li>
<li><strong>D (cyan):</strong> teilt den Ball in drei Bälle.</li>
<li><strong>S (orange):</strong> verringert die Ballgeschwindigkeit.</li>
<li><strong>P (grau):</strong> gibt ein zusätzliches Leben.</li>
<li><strong>B (magenta):</strong> öffnet ein Tor am rechten Rand. Bewege den Schläger durch das Tor, um die nächste Stufe zu erreichen.</li>
</ul>
<p>Solange der D-Bonus aktiv ist, erscheinen keine weiteren Boni. Das endet, wenn nur noch ein Ball übrig ist.</p>
<p>Der Ball prallt je nach Auftreffpunkt in unterschiedlichen Winkeln vom Schläger ab: am Rand in einem flachen, auf dem roten Bereich ungefähr im 45-Grad-Winkel und auf dem grauen Bereich in einem steilen Winkel.</p>
<p>Gelegentlich tauchen Monster auf und bewegen sich zufällig nach unten. Trifft der Ball ein Monster, wird er in einem zufälligen Winkel abgelenkt. Ein Monster verschwindet, wenn es vom Ball, einem Laser oder dem Schläger getroffen wird.</p>
<p>Weitere Informationen (auf Englisch): <a href="https://strategywiki.org/wiki/Arkanoid" class="external" target="_blank" rel="noopener noreferrer">Arkanoid</a>.</p>
<h3>Maussteuerung</h3>
<p>Bewege die Maus nach links oder rechts, um den Schläger zu bewegen. Während des Spiels wird der Mauszeiger ausgeblendet. Drücke Esc, um die Maussteuerung des Browsers zurückzuerhalten.</p>
<p>Mit einem Mausklick kannst du den Laser abfeuern oder einen vom C-Bonus gefangenen Ball freigeben.</p>
<h3>Tastatursteuerung</h3>
<ul>
<li><strong>P:</strong> Spiel pausieren oder fortsetzen.</li>
<li><strong>M:</strong> Ton ein- oder ausschalten.</li>
<li><strong>Pfeil links/rechts:</strong> Schläger bewegen.</li>
<li><strong>Y + Pfeil links/rechts:</strong> Schläger schneller bewegen.</li>
<li><strong>Leertaste:</strong> Laser abfeuern oder einen vom C-Bonus gefangenen Ball freigeben.</li>
<li><strong>Esc:</strong> Mauszeiger freigeben.</li>
</ul>
<h3>Touchsteuerung</h3>
<p>Wische auf dem Spielfeld nach links oder rechts, um den Schläger zu bewegen. Tippe auf den roten Kreis am unteren Rand, um den Laser abzufeuern oder einen vom C-Bonus gefangenen Ball freizugeben.</p>`,
    en: `<h3>Goal and rules</h3>
<p>Start a new game from the menu. After a game over, use Continue Game, when available, to replay the current level.</p>
<p>Destroy all colored bricks to advance to the next level. Gold bricks are indestructible. Gray (silver) bricks need at least two hits.</p>
<p>Sometimes a power-up falls when you destroy a colored brick. Catch it with the paddle to activate its effect:</p>
<ul>
<li><strong>L (red):</strong> activates the laser.</li>
<li><strong>C (green):</strong> catches the ball on the paddle for a short time.</li>
<li><strong>E (blue):</strong> widens the paddle.</li>
<li><strong>D (cyan):</strong> splits the ball into three balls.</li>
<li><strong>S (orange):</strong> slows the ball down.</li>
<li><strong>P (gray):</strong> grants an extra life.</li>
<li><strong>B (magenta):</strong> opens a gate at the right edge. Move the paddle through it to advance to the next level.</li>
</ul>
<p>While the D power-up is active, no more power-ups appear. This ends when only one ball remains.</p>
<p>The ball reflects off the paddle at different angles depending on where it hits: a shallow angle at the edge, about 45 degrees on the red section, and a steep angle on the gray section.</p>
<p>Monsters occasionally appear and move downward unpredictably. Hitting a monster deflects the ball at a random angle. A monster disappears when hit by the ball, a laser, or the paddle.</p>
<p>More information: <a href="https://strategywiki.org/wiki/Arkanoid" class="external" target="_blank" rel="noopener noreferrer">Arkanoid</a>.</p>
<h3>Mouse controls</h3>
<p>Move the mouse left or right to move the paddle. The pointer is hidden during play. Press Esc to regain control of the browser pointer.</p>
<p>Click to fire the laser or release a ball caught by the C power-up.</p>
<h3>Keyboard controls</h3>
<ul>
<li><strong>P:</strong> pause or resume the game.</li>
<li><strong>M:</strong> toggle sound.</li>
<li><strong>Left/right arrows:</strong> move the paddle.</li>
<li><strong>Y + left/right arrow:</strong> move the paddle faster.</li>
<li><strong>Space:</strong> fire the laser or release a ball caught by the C power-up.</li>
<li><strong>Esc:</strong> release the pointer.</li>
</ul>
<h3>Touch controls</h3>
<p>Swipe left or right on the playfield to move the paddle. Tap the red circle near the bottom to fire the laser or release a ball caught by the C power-up.</p>`,
};

export function getHelpText(locale: string): string {
    return locale.toLowerCase().startsWith("de") ? help.de : help.en;
}
