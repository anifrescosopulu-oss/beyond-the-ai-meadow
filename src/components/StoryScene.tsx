import type { CSSProperties } from 'react';
// Original vector illustrations, not screenshots or depictions of SyntrofAI UI.
export function StoryScene({ motif, label, small = false }: { motif: string; label: string; small?: boolean }) {
  return <svg className={`story-scene ${small ? 'small' : ''}`} viewBox="0 0 500 330" role="img" aria-label={label}>
    <defs><filter id={`paper-${motif}`}><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" seed="8"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".08"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter></defs>
    <g filter={`url(#paper-${motif})`} stroke="var(--sketch)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 274 Q95 214 205 251 Q366 201 486 266 L486 310 Q210 330 14 294Z" fill="var(--hill-light)" stroke="none"/>
      <path d="M30 292 Q130 244 260 279 Q381 240 470 281" fill="none" stroke="var(--hill)" strokeWidth="9" opacity=".5"/>
      <path d="M248 320 Q315 283 248 265 Q201 248 240 241" fill="none" stroke="var(--paper)" strokeWidth="17"/>
      <g className="scene-tree"><path d="M79 265L83 192" strokeWidth="6"/><path d="M83 143 C34 129 26 200 64 210 C87 233 123 207 119 178 C124 151 106 135 83 143Z" fill="var(--tree)"/><path d="M55 167Q59 148 80 150" fill="none" stroke="var(--hill-light)" strokeWidth="5"/></g>
      <g className="scene-building"><path d="M157 170L330 167L327 267L154 267Z" fill="var(--paper)"/><path d="M133 173L240 91L350 169L336 184L239 113L148 185Z" fill="var(--roof)"/><path d="M281 117L282 80L303 83L302 136" fill="var(--roof)"/><path d="M228 215Q247 187 265 214L266 267L228 267Z" fill="var(--wood)"/><path d="M171 198L204 196L205 230L172 231Z M284 196L314 198L313 232L283 230Z" fill="var(--sky)"/><path d="M188 197L188 230M172 213L205 213M297 197L297 231M284 214L313 214" fill="none"/><circle cx="256" cy="239" r="3" fill="var(--gold)"/>
      <path d="M157 186Q232 179 330 187" stroke="var(--gold)" fill="none" opacity=".5"/>
      </g>
      <g className="scene-object">
      {motif === 'finance' && <><path d="M333 223L407 211L418 280L345 291Z" fill="var(--paper)"/><path d="M345 243L394 235M349 255L403 247M351 268L375 262"/><path d="M371 237L380 273" stroke="var(--roof)"/><circle cx="423" cy="275" r="13" fill="var(--gold)"/><path d="M422 268L424 282M418 273L428 277"/></>}
      {motif === 'agency' && <><path d="M359 289L365 178" strokeWidth="7"/><path d="M333 176L413 170L417 236L334 243Z" fill="var(--paper)"/><circle cx="359" cy="196" r="9" fill="var(--roof)"/><path d="M345 220Q356 204 371 217M381 191L403 187M381 203L402 200M379 217L402 213"/></>}
      {motif === 'freight' && <><path d="M320 233L390 230L390 281L320 281Z" fill="var(--roof)"/><path d="M390 246L417 245L438 264L439 282L390 282Z" fill="var(--gold)"/><path d="M399 250L414 250L425 263L399 263Z" fill="var(--sky)"/><circle cx="341" cy="283" r="13" fill="var(--wood)"/><circle cx="416" cy="283" r="13" fill="var(--wood)"/><circle cx="341" cy="283" r="5" fill="var(--paper)"/><circle cx="416" cy="283" r="5" fill="var(--paper)"/></>}
      {motif === 'legal' && <><path d="M337 240Q358 228 380 242Q402 224 424 235L424 281Q401 272 380 285Q357 273 337 282Z" fill="var(--paper)"/><path d="M380 242L380 285M346 247L368 249M345 258L368 261M390 245L414 241M390 259L414 254"/><path d="M333 285Q359 280 380 292Q404 279 429 285" fill="none" stroke="var(--roof)" strokeWidth="5"/></>}
      {motif === 'insurance' && <><path d="M383 177Q339 179 333 228Q345 211 358 226Q372 209 385 226Q400 209 415 225Q429 213 440 225Q430 179 383 177Z" fill="var(--roof)"/><path d="M383 176L386 277Q386 298 402 286" fill="none" strokeWidth="5"/><path d="M383 181Q362 196 358 226M383 181Q408 193 415 225" fill="none"/></>}
      {motif === 'property' && <><circle cx="369" cy="241" r="21" fill="var(--gold)"/><circle cx="369" cy="241" r="9" fill="var(--paper)"/><path d="M384 255L421 287L431 278L420 269L412 277L406 270L413 263L395 249Z" fill="var(--gold)"/></>}
      {motif === 'manufacturing' && <><path d="M335 237L381 219L425 239L424 284L376 304L335 281Z" fill="var(--gold)"/><path d="M335 237L376 256L425 239M376 256L376 304M357 229L403 248L403 267L391 271L390 249" fill="none"/><path d="M345 266L360 272" stroke="var(--roof)" strokeWidth="5"/></>}
      {motif === 'healthcare' && <><path d="M337 242Q338 229 350 230L419 229Q429 230 430 241L432 282L335 283Z" fill="var(--roof)"/><path d="M365 230L365 214L402 214L403 230" fill="none" strokeWidth="6"/><path d="M375 244L393 244L394 253L404 253L404 267L394 267L394 276L376 276L376 267L365 267L365 253L375 253Z" fill="var(--paper)" stroke="none"/></>}
      </g>
      {[38,116,302,455].map((x,i)=><g key={x} className="scene-flower" style={{ '--i': i } as CSSProperties}><path d={`M${x} 296q-8-17 0-32`} stroke="var(--tree)"/><path d={`M${x-10} 263q-5-19 10-8q15-12 12 4q-5 16-22 4Z`} fill="var(--gold)"/><path d={`M${x} 287q15-17 18-7q-5 12-18 7Z`} fill="var(--hill)"/></g>)}
    </g>
  </svg>;
}
