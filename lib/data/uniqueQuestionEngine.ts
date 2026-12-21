import { DiagramConfig, DiagramShape } from '@/components/NonVerbalDiagram'

// Deterministic Hash Function for strings
function stringHash(str: string): number {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i)
  }
  return Math.abs(hash >>> 0)
}

// Deterministic Pseudo-Random Generator
function pseudoRandom(seed: number) {
  const x = Math.sin(seed++) * 10000
  return x - Math.floor(x)
}

// Deterministic Array Shuffle with Correct Option Tracking
function shuffleWithCorrectIndex<T>(items: T[], correctIdx: number, seed: number): { shuffled: T[]; newCorrectIdx: number } {
  const indexed = items.map((item, idx) => ({ item, isCorrect: idx === correctIdx }))
  
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(pseudoRandom(seed + i * 31) * (i + 1))
    const temp = indexed[i]
    indexed[i] = indexed[j]
    indexed[j] = temp
  }

  const shuffled = indexed.map(x => x.item)
  const newCorrectIdx = indexed.findIndex(x => x.isCorrect)
  return { shuffled, newCorrectIdx }
}

// ═════════════════════════════════════════════════════════════════════════════
// 1. COMPLETE MULTI-CONCEPT NON-VERBAL INTELLIGENCE ENGINE (64 MCQs / Test)
// ═════════════════════════════════════════════════════════════════════════════
export function getUniqueNonVerbalQuestions(
  testNumber: number, 
  count: number = 64, 
  courseKey: string = 'general'
): Array<{
  id: number
  question_text: string
  diagram: DiagramConfig
  correct_option_index: number
  explanation: string
}> {
  const questions: Array<{
    id: number
    question_text: string
    diagram: DiagramConfig
    correct_option_index: number
    explanation: string
  }> = []

  const courseSalt = stringHash(courseKey)
  const seedBase = (testNumber - 1) * count

  for (let i = 0; i < count; i++) {
    const qIndex = seedBase + i + 1
    const qSeed = (courseSalt * 37) + (testNumber * 10000) + (i * 149) + 23
    const conceptType = i % 18 // Expanded to 18 modules

    switch (conceptType) {
      case 0: {
        const rawOpts = [
          { shapes: [{ type: 'pattern_wallpaper' as const, x: 50, y: 50, size: 50, val: 1 }] },
          { shapes: [{ type: 'pattern_wallpaper' as const, x: 50, y: 50, size: 50, val: 2 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 40 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 40 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `PATTERN COMPLETION: Select the precise missing patch from the options below to perfectly complete the continuous spatial grid.`,
          diagram: {
            type: 'pattern_completion',
            problemFigures: [{ shapes: [{ type: 'pattern_wallpaper', x: 50, y: 25, size: 100, val: 0 }] }],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `By aligning the boundary intersections of the concentric arcs in the wallpaper lattice, Option ${String.fromCharCode(65 + newCorrectIdx)} seamlessly bridges the missing continuity.`
        })
        break
      }

      case 1: {
        const left1 = (qSeed % 5) + 2
        const right1 = (qSeed % 4) + 3
        const bot1 = (qSeed % 3) + 1
        const head1 = left1 + right1 - bot1

        const left2 = left1 + 2
        const right2 = right1 + 1
        const bot2 = bot1 + 2
        const head2 = left2 + right2 - bot2

        const left3 = left1 + 3
        const right3 = right1 + 4
        const bot3 = bot1 + 1
        const correctHead = left3 + right3 - bot3

        const rawOpts = [
          { shapes: [{ type: 'number_stickman' as const, x: 50, y: 50, size: 50, numTop: correctHead }] },
          { shapes: [{ type: 'number_stickman' as const, x: 50, y: 50, size: 50, numTop: correctHead + 2 }] },
          { shapes: [{ type: 'number_stickman' as const, x: 50, y: 50, size: 50, numTop: correctHead - 1 }] },
          { shapes: [{ type: 'number_stickman' as const, x: 50, y: 50, size: 50, numTop: correctHead + 4 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `ARITHMETIC FIGURE: Deduce the mathematical relationship between the limbs to find the missing head value:`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'number_stickman', x: 50, y: 50, size: 50, numTop: head1, numLeft: left1, numRight: right1, numBottom: bot1 }] },
              { shapes: [{ type: 'number_stickman', x: 50, y: 50, size: 50, numTop: head2, numLeft: left2, numRight: right2, numBottom: bot2 }] },
              { shapes: [{ type: 'number_stickman', x: 50, y: 50, size: 50, numTop: -1, numLeft: left3, numRight: right3, numBottom: bot3 }] }
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `The logic is: (Left Arm + Right Arm) - Legs = Head. For figure 3: (${left3} + ${right3}) - ${bot3} = ${correctHead}. Option ${String.fromCharCode(65 + newCorrectIdx)} is correct.`
        })
        break
      }

      case 2: {
        const left1 = (qSeed % 8) + 10
        const right1 = (qSeed % 6) + 12
        const bot1 = (qSeed % 5) + 5
        const head1 = left1 + right1 - bot1

        const left2 = left1 + 4
        const right2 = right1 + 3
        const bot2 = bot1 + 2
        const correctHead = left2 + right2 - bot2

        const rawOpts = [
          { shapes: [{ type: 'number_house' as const, x: 50, y: 50, size: 50, numTop: correctHead }] },
          { shapes: [{ type: 'number_house' as const, x: 50, y: 50, size: 50, numTop: correctHead + 3 }] },
          { shapes: [{ type: 'number_house' as const, x: 50, y: 50, size: 50, numTop: correctHead - 2 }] },
          { shapes: [{ type: 'number_house' as const, x: 50, y: 50, size: 50, numTop: correctHead + 6 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `ARITHMETIC MATRICES: Determine the structural math rule connecting the windows and doors to find the attic value:`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'number_house', x: 50, y: 50, size: 50, numTop: head1, numLeft: left1, numRight: right1, numBottom: bot1 }] },
              { shapes: [{ type: 'number_house', x: 50, y: 50, size: 50, numTop: -1, numLeft: left2, numRight: right2, numBottom: bot2 }] }
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `The logic is: (Left Window + Right Window) - Door = Attic Roof. For figure 2: (${left2} + ${right2}) - ${bot2} = ${correctHead}. Option ${String.fromCharCode(65 + newCorrectIdx)} is correct.`
        })
        break
      }

      case 3: {
        const shapeRow1: DiagramShape['type'] = (qSeed % 2 === 0) ? 'circle' : 'rect'
        const shapeRow2: DiagramShape['type'] = 'triangle'
        const shapeRow3: DiagramShape['type'] = 'diamond'

        const matrixGrid = [
          [
            { shapes: [{ type: shapeRow1, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }] },
            { shapes: [{ type: shapeRow1, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 40, y: 50, size: 8 }, { type: 'dot' as const, x: 60, y: 50, size: 8 }] },
            { shapes: [{ type: shapeRow1, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 35, y: 50, size: 8 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }, { type: 'dot' as const, x: 65, y: 50, size: 8 }] },
          ],
          [
            { shapes: [{ type: shapeRow2, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }] },
            { shapes: [{ type: shapeRow2, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 40, y: 50, size: 8 }, { type: 'dot' as const, x: 60, y: 50, size: 8 }] },
            { shapes: [{ type: shapeRow2, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 35, y: 50, size: 8 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }, { type: 'dot' as const, x: 65, y: 50, size: 8 }] },
          ],
          [
            { shapes: [{ type: shapeRow3, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }] },
            { shapes: [{ type: shapeRow3, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 40, y: 50, size: 8 }, { type: 'dot' as const, x: 60, y: 50, size: 8 }] },
            { shapes: [{ type: shapeRow3, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 35, y: 50, size: 8 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }, { type: 'dot' as const, x: 65, y: 50, size: 8 }], isMissing: true },
          ]
        ]

        const correctAns = { shapes: [{ type: shapeRow3, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 35, y: 50, size: 8 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }, { type: 'dot' as const, x: 65, y: 50, size: 8 }] }
        const rawOpts = [
          correctAns,
          { shapes: [{ type: shapeRow3, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }] },
          { shapes: [{ type: shapeRow2, x: 50, y: 50, size: 40 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }] },
          { shapes: [{ type: shapeRow1, x: 50, y: 50, size: 40 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `3x3 MATRIX REASONING: Examine row and column patterns to discover the missing 9th figure:`,
          diagram: {
            type: 'matrix',
            matrixGrid: matrixGrid,
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `Rows dictate shape type while columns add internal dots (1 → 2 → 3). The 9th cell requires a Diamond with 3 dots (Option ${String.fromCharCode(65 + newCorrectIdx)}).`
        })
        break
      }

      case 4: {
        const oddRule = (qSeed % 3)
        let raw5Opts: any[] = []
        let exp = ''

        if (oddRule === 0) {
          raw5Opts = [
            { shapes: [{ type: 'semicircle' as const, x: 50, y: 50, size: 50 }], label: '(A)' },
            { shapes: [{ type: 'triangle' as const, x: 50, y: 50, size: 50 }], label: '(B)' },
            { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 50 }], label: '(C)' },
            { shapes: [{ type: 'pentagon' as const, x: 50, y: 50, size: 50 }], label: '(D)' },
            { shapes: [{ type: 'hexagon' as const, x: 50, y: 50, size: 50 }], label: '(E)' }
          ]
          exp = `Figures B, C, D, E are all closed straight-line polygons. Option A is an open curved arc.`
        } else if (oddRule === 1) {
          raw5Opts = [
            { shapes: [{ type: 'triangle' as const, x: 50, y: 50, size: 50 }], label: '(A)' },
            { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 50 }], label: '(B)' },
            { shapes: [{ type: 'diamond' as const, x: 50, y: 50, size: 50 }], label: '(C)' },
            { shapes: [{ type: 'hexagon' as const, x: 50, y: 50, size: 50 }], label: '(D)' },
            { shapes: [{ type: 'plus' as const, x: 50, y: 50, size: 50 }], label: '(E)' }
          ]
          exp = `All other shapes have an even number of vertices (4, 4, 6, 4). Option A (Triangle) has an odd count of 3.`
        } else {
          raw5Opts = [
            { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 50 }], label: '(A)' },
            { shapes: [{ type: 'triangle' as const, x: 50, y: 50, size: 50 }, { type: 'dot' as const, x: 50, y: 50, size: 10 }], label: '(B)' },
            { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }, { type: 'dot' as const, x: 50, y: 50, size: 10 }], label: '(C)' },
            { shapes: [{ type: 'diamond' as const, x: 50, y: 50, size: 50 }, { type: 'dot' as const, x: 50, y: 50, size: 10 }], label: '(D)' },
            { shapes: [{ type: 'pentagon' as const, x: 50, y: 50, size: 50 }, { type: 'dot' as const, x: 50, y: 50, size: 10 }], label: '(E)' }
          ]
          exp = `Every shape contains an internal target dot except Option A.`
        }

        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(raw5Opts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `CLASSIFICATION: Choose the figure that does NOT belong to the group (Odd One Out):`,
          diagram: {
            type: 'odd_one_out',
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `${exp} Therefore, Option ${String.fromCharCode(65 + newCorrectIdx)} is the odd figure.`
        })
        break
      }

      case 5: {
        const startH = (qSeed % 5) + 1
        const hStep = 2
        const correctH = startH + hStep * 3

        const rawOpts = [
          { shapes: [{ type: 'clock_face' as const, x: 50, y: 50, size: 60, hours: correctH, minutes: 0 }] },
          { shapes: [{ type: 'clock_face' as const, x: 50, y: 50, size: 60, hours: (correctH + 3) % 12, minutes: 0 }] },
          { shapes: [{ type: 'clock_face' as const, x: 50, y: 50, size: 60, hours: (correctH + 5) % 12, minutes: 0 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `CLOCK DIAL LOGIC: Analyze the +${hStep} hour progressive rotation of the clock hand to find the next dial:`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'clock_face', x: 50, y: 50, size: 60, hours: startH, minutes: 0 }] },
              { shapes: [{ type: 'clock_face', x: 50, y: 50, size: 60, hours: startH + hStep, minutes: 0 }] },
              { shapes: [{ type: 'clock_face', x: 50, y: 50, size: 60, hours: startH + hStep * 2, minutes: 0 }] },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `The hour hand advances by +${hStep} hours per stage. Option ${String.fromCharCode(65 + newCorrectIdx)} is correct.`
        })
        break
      }

      case 6: {
        const rawOpts = [
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 55 }, { type: 'dot' as const, x: 35, y: 35, size: 8 }, { type: 'dot' as const, x: 65, y: 35, size: 8 }, { type: 'dot' as const, x: 35, y: 65, size: 8 }, { type: 'dot' as const, x: 65, y: 65, size: 8 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 55 }, { type: 'dot' as const, x: 50, y: 50, size: 8 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 55 }, { type: 'dot' as const, x: 35, y: 35, size: 8 }, { type: 'dot' as const, x: 65, y: 65, size: 8 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `PAPER FOLDING: A square paper is folded into quarters and punched with a single hole. When unfolded, which pattern appears?`,
          diagram: {
            type: 'folding',
            problemFigures: [
              { shapes: [{ type: 'rect', x: 50, y: 50, size: 55 }], label: 'Square' },
              { shapes: [{ type: 'triangle', x: 50, y: 50, size: 55 }], label: 'Folded' },
              { shapes: [{ type: 'triangle', x: 50, y: 50, size: 55 }, { type: 'dot', x: 50, y: 60, size: 8 }], label: 'Punched' }
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `Unfolding diagonally across both axes creates 4 symmetrical holes in all 4 quadrant corners (Option ${String.fromCharCode(65 + newCorrectIdx)}).`
        })
        break
      }

      case 7: {
        const rawOpts = [
          { shapes: [{ type: 'overlapping_regions' as const, x: 50, y: 50, size: 50, x1: 45, y1: 50 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 50 }, { type: 'dot' as const, x: 50, y: 50, size: 10 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'triangle' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `DOT SITUATION: In the problem figure, a dot is placed in the region common to the Circle and Triangle only. Select the option satisfying the identical overlap:`,
          diagram: {
            type: 'dot_situation',
            problemFigures: [
              { shapes: [{ type: 'overlapping_regions', x: 50, y: 50, size: 50, x1: 45, y1: 50 }], label: 'Problem' }
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `The dot lies in the intersection of Circle and Triangle (outside Rectangle). Option ${String.fromCharCode(65 + newCorrectIdx)} is the only valid figure.`
        })
        break
      }

      case 8: {
        const baseShape = (qSeed % 2 === 0) ? 'arrow' : 'pinwheel'
        const rawOpts = [
          { shapes: [{ type: baseShape as any, x: 50, y: 50, size: 50, rotation: 180 }] },
          { shapes: [{ type: baseShape as any, x: 50, y: 50, size: 50, rotation: 0 }] },
          { shapes: [{ type: baseShape as any, x: 50, y: 50, size: 50, rotation: 90 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 40 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `MIRROR REFLECTION: Identify the exact lateral mirror reflection of the given figure across the vertical plane ( | ):`,
          diagram: {
            type: 'mirror',
            problemFigures: [
              { shapes: [{ type: baseShape as any, x: 50, y: 50, size: 50, rotation: 0 }], label: 'Object' },
              { shapes: [{ type: 'line', x1: 50, y1: 10, x2: 50, y2: 90, stroke: '#B8212E', strokeWidth: 2 }], label: 'Mirror Plane' }
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `A vertical mirror reflection laterally reverses left and right orientations. Option ${String.fromCharCode(65 + newCorrectIdx)} is the exact true reflection.`
        })
        break
      }

      case 9: {
        const rawOpts = [
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'star' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'plus' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'dot' as const, x: 50, y: 50, size: 30 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `CUBE LOGIC: When the unfolded cross net is folded into a 3D cube, which face lies OPPOSITE to the shaded base?`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'cube_net', x: 50, y: 50, size: 70, fill: '#B8212E', text: '★' }], label: 'Unfolded Net' }
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `In an unfolded cube cross net, alternate squares along the same line fold into opposite parallel faces (Option ${String.fromCharCode(65 + newCorrectIdx)}).`
        })
        break
      }

      case 10: {
        const rawOpts = [
          { shapes: [{ type: 'star' as const, x: 50, y: 50, size: 60 }, { type: 'triangle' as const, x: 50, y: 50, size: 30, fill: '#0A192F' }] },
          { shapes: [{ type: 'triangle' as const, x: 50, y: 50, size: 60 }, { type: 'star' as const, x: 50, y: 50, size: 30 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `GEOMETRIC ANALOGY: Select the figure that satisfies the proportional relationship (A : B :: C : ?):`,
          diagram: {
            type: 'analogy',
            problemFigures: [
              { shapes: [{ type: 'rect', x: 50, y: 50, size: 60 }, { type: 'circle', x: 50, y: 50, size: 30, fill: '#0A192F' }], label: '(A)' },
              { shapes: [{ type: 'circle', x: 50, y: 50, size: 60 }, { type: 'rect', x: 50, y: 50, size: 30, fill: '#0A192F' }], label: '(B)' },
              { shapes: [{ type: 'triangle', x: 50, y: 50, size: 60 }, { type: 'star', x: 50, y: 50, size: 30, fill: '#0A192F' }], label: '(C)' },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `In pair (A : B), inner and outer figures swap positions with inverted shading. Applying this to (C) yields Option ${String.fromCharCode(65 + newCorrectIdx)}.`
        })
        break
      }

      case 11: {
        const isClockwise = (qSeed % 2) === 0
        const step = isClockwise ? 1 : 3
        const correctQuad = (3 * step) % 4

        const rawOpts = [
          { shapes: [{ type: 'pie_quadrant' as const, x: 50, y: 50, size: 50, quadrant: correctQuad }] },
          { shapes: [{ type: 'pie_quadrant' as const, x: 50, y: 50, size: 50, quadrant: (correctQuad + 1) % 4 }] },
          { shapes: [{ type: 'pie_quadrant' as const, x: 50, y: 50, size: 50, quadrant: (correctQuad + 2) % 4 }] },
          { shapes: [{ type: 'pie_quadrant' as const, x: 50, y: 50, size: 50, quadrant: (correctQuad + 3) % 4 }] },
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `QUADRANT SWEEP: Analyze the 90° ${isClockwise ? 'clockwise' : 'anti-clockwise'} sector shading sequence to find the next state:`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'pie_quadrant', x: 50, y: 50, size: 50, quadrant: 0 }] },
              { shapes: [{ type: 'pie_quadrant', x: 50, y: 50, size: 50, quadrant: step % 4 }] },
              { shapes: [{ type: 'pie_quadrant', x: 50, y: 50, size: 50, quadrant: (2 * step) % 4 }] },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `The shaded quadrant rotates ${isClockwise ? 'clockwise' : 'anti-clockwise'} by 90° at each step, pointing to Option ${String.fromCharCode(65 + newCorrectIdx)}.`
        })
        break
      }

      case 12: {
        const startR = (qSeed % 2) + 1
        const correctCount = startR + 3

        const rawOpts = [
          { shapes: [{ type: 'target_rings' as const, x: 50, y: 50, size: 60, val: correctCount }] },
          { shapes: [{ type: 'target_rings' as const, x: 50, y: 50, size: 60, val: 1 }] },
          { shapes: [{ type: 'target_rings' as const, x: 50, y: 50, size: 60, val: 2 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `CONCENTRIC SHELLS: Which figure continues the progressive boundary ring expansion?`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'target_rings', x: 50, y: 50, size: 60, val: startR }] },
              { shapes: [{ type: 'target_rings', x: 50, y: 50, size: 60, val: startR + 1 }] },
              { shapes: [{ type: 'target_rings', x: 50, y: 50, size: 60, val: startR + 2 }] },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `Each consecutive box adds exactly 1 outer boundary ring. Option ${String.fromCharCode(65 + newCorrectIdx)} is correct.`
        })
        break
      }

      case 13: {
        const correctVal = ((qSeed % 3) + 1) + 3

        const rawOpts = [
          { shapes: [{ type: 'dice_face' as const, x: 50, y: 50, size: 50, val: correctVal }] },
          { shapes: [{ type: 'dice_face' as const, x: 50, y: 50, size: 50, val: (correctVal === 6 ? 1 : correctVal + 1) }] },
          { shapes: [{ type: 'dice_face' as const, x: 50, y: 50, size: 50, val: (correctVal === 1 ? 5 : correctVal - 1) }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `DOMINO VALUE LOGIC: Determine the missing face following the point addition progression:`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'dice_face', x: 50, y: 50, size: 50, val: correctVal - 3 }] },
              { shapes: [{ type: 'dice_face', x: 50, y: 50, size: 50, val: correctVal - 2 }] },
              { shapes: [{ type: 'dice_face', x: 50, y: 50, size: 50, val: correctVal - 1 }] },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `Point count increases by +1 each stage. Option ${String.fromCharCode(65 + newCorrectIdx)} has ${correctVal} points.`
        })
        break
      }

      case 14: {
        const correctCount = ((qSeed % 2) + 1) + 3

        const makeChevrons = (c: number) => {
          const list: DiagramShape[] = []
          for (let idx = 0; idx < c; idx++) {
            list.push({ type: 'chevron', x: 50, y: 35 + idx * 12, size: 40 })
          }
          return list
        }

        const rawOpts = [
          { shapes: makeChevrons(correctCount) },
          { shapes: makeChevrons(1) },
          { shapes: [{ type: 'star' as const, x: 50, y: 50, size: 40 }] },
          { shapes: [{ type: 'cross' as const, x: 50, y: 50, size: 40 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `CHEVRON RANK PROGRESSION: Identify the figure that follows the ascending chevron stripe sequence:`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: makeChevrons(correctCount - 3) },
              { shapes: makeChevrons(correctCount - 2) },
              { shapes: makeChevrons(correctCount - 1) },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `Each box increments by +1 chevron stripe. Option ${String.fromCharCode(65 + newCorrectIdx)} is correct.`
        })
        break
      }

      case 15: {
        const rawOpts = [
          { shapes: [{ type: 'divided_box' as const, x: 50, y: 50, size: 55, stripes: 4 }] },
          { shapes: [{ type: 'divided_box' as const, x: 50, y: 50, size: 55, stripes: 1 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `CROSSHATCH PARTITION: Which figure correctly completes the internal box partitioning sequence?`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'divided_box', x: 50, y: 50, size: 55, stripes: 1 }] },
              { shapes: [{ type: 'divided_box', x: 50, y: 50, size: 55, stripes: 2 }] },
              { shapes: [{ type: 'divided_box', x: 50, y: 50, size: 55, stripes: 3 }] },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `The box adds internal division lines progressively (1 vertical → 2 orthogonal → 3 diagonal → 4 quad-intersecting). Option ${String.fromCharCode(65 + newCorrectIdx)} has 4 divisions.`
        })
        break
      }

      case 16: {
        const rawOpts = [
          { shapes: [{ type: 'hexagon' as const, x: 50, y: 50, size: 55 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'star' as const, x: 50, y: 50, size: 50 }] },
          { shapes: [{ type: 'triangle' as const, x: 50, y: 50, size: 50 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `POLYGON SIDES: Which regular polygon correctly continues the side-count progression?`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'triangle', x: 50, y: 50, size: 50 }] },
              { shapes: [{ type: 'rect', x: 50, y: 50, size: 50 }] },
              { shapes: [{ type: 'pentagon', x: 50, y: 50, size: 55 }] },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `Number of polygon edges increases by +1 each time (Triangle 3 → Square 4 → Pentagon 5 → Hexagon 6). Option ${String.fromCharCode(65 + newCorrectIdx)} is the 6-sided hexagon.`
        })
        break
      }

      case 17: {
        const correctH = 135
        const rawOpts = [
          { shapes: [{ type: 'hourglass' as const, x: 50, y: 50, size: 50, rotation: correctH }] },
          { shapes: [{ type: 'hourglass' as const, x: 50, y: 50, size: 50, rotation: (correctH + 90) % 360 }] },
          { shapes: [{ type: 'rect' as const, x: 50, y: 50, size: 40 }] },
          { shapes: [{ type: 'circle' as const, x: 50, y: 50, size: 40 }] }
        ]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOpts, 0, qSeed)

        questions.push({
          id: qIndex,
          question_text: `HOURGLASS TILT: Select the figure that satisfies the progressive 45° angular tilt:`,
          diagram: {
            type: 'series',
            problemFigures: [
              { shapes: [{ type: 'hourglass', x: 50, y: 50, size: 50, rotation: 0 }] },
              { shapes: [{ type: 'hourglass', x: 50, y: 50, size: 50, rotation: 45 }] },
              { shapes: [{ type: 'hourglass', x: 50, y: 50, size: 50, rotation: 90 }] },
            ],
            optionFigures: shuffled
          },
          correct_option_index: newCorrectIdx,
          explanation: `The hourglass tilts clockwise by 45° in each step, leading directly to Option ${String.fromCharCode(65 + newCorrectIdx)}.`
        })
        break
      }
    }
  }

  return questions
}

// ═════════════════════════════════════════════════════════════════════════════
// 2. UNIQUE VERBAL INTELLIGENCE GENERATOR (84 MCQs / Test)
// ═════════════════════════════════════════════════════════════════════════════
export function getUniqueVerbalQuestions(
  testNumber: number, 
  count: number = 84,
  courseKey: string = 'general'
): Array<{
  id: number
  question_text: string
  options: string[]
  correct_option_index: number
  explanation: string
}> {
  const questions: Array<{
    id: number
    question_text: string
    options: string[]
    correct_option_index: number
    explanation: string
  }> = []

  const courseSalt = stringHash(courseKey)
  const seedBase = (testNumber - 1) * count

  for (let i = 0; i < count; i++) {
    const qIndex = seedBase + i + 1
    const categoryMod = i % 12
    const questionSeed = (courseSalt * 43) + (testNumber * 1000) + (i * 17)

    switch (categoryMod) {
      case 0: {
        const start = 2 + ((questionSeed % 7) * 3) + ((i % 5) * 4)
        const diff = ((questionSeed + i) % 6) + 3
        const n1 = start
        const n2 = n1 + diff
        const n3 = n2 + diff
        const n4 = n3 + diff
        const n5 = n4 + diff

        const rawOptions = [`${n5}`, `${n5 + 2}`, `${n5 - 3}`, `${n5 + diff}`]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: `Which number continues the sequence? ${n1}, ${n2}, ${n3}, ${n4}, ...`,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: `Each successive term increases by +${diff}. Therefore: ${n4} + ${diff} = ${n5}.`
        })
        break
      }

      case 1: {
        const factor = (i % 3) + 2
        const base = (questionSeed % 4) + 2
        const v1 = base
        const v2 = v1 * factor
        const v3 = v2 * factor
        const v4 = v3 * factor

        const rawOptions = [`${v4}`, `${v4 - factor}`, `${v4 + factor * 2}`, `${v3 * (factor + 1)}`]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: `Find the next number in the geometric series: ${v1}, ${v2}, ${v3}, ...`,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: `Each number is multiplied by ${factor}. Thus, ${v3} × ${factor} = ${v4}.`
        })
        break
      }

      case 2: {
        const cipherPairs = [
          { original: 'ARMY', code: 'BSNZ', target: 'NAVY', targetCode: 'OBWZ', wrong: ['PBXA', 'MCUX', 'NAWZ'], rule: '+1 to each letter' },
          { original: 'PILOT', code: 'QJMPU', target: 'RADAR', targetCode: 'SBEBS', wrong: ['RCEBS', 'TCFCT', 'SACAS'], rule: '+1 to each letter' },
          { original: 'BRAVE', code: 'DTBXG', target: 'HONOR', targetCode: 'JQPQT', wrong: ['IPQPS', 'KRQSU', 'GMPNQ'], rule: '+2 to each letter' },
          { original: 'TANK', code: 'UCPM', target: 'GUNS', targetCode: 'HWOU', wrong: ['IVPV', 'FTMR', 'HVOT'], rule: '+1, +2 pattern' },
          { original: 'DEFENCE', code: 'EDGFOED', target: 'VALIANT', targetCode: 'WBMMBOU', wrong: ['XBNNBPU', 'UBKHZMS', 'VAKIANU'], rule: '+1 shift' }
        ]
        const c = cipherPairs[(questionSeed + i) % cipherPairs.length]
        const rawOptions = [c.targetCode, c.wrong[0], c.wrong[1], c.wrong[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: `If '${c.original}' is written as '${c.code}' in a military code, how will '${c.target}' be written?`,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: `The cipher rule is ${c.rule}. Applying this to '${c.target}' gives '${c.targetCode}'.`
        })
        break
      }

      case 3: {
        const directions = [
          { text: "A cadet marches 10 meters North, turns right and walks 5 meters, then turns right again and walks 10 meters. In which direction is the cadet from the starting point?", ans: "East", wrong: ["North", "South", "West"] },
          { text: "A surveillance drone flies 15 km West, turns South and flies 8 km, then turns East and flies 15 km. How far and in which direction is it from the base?", ans: "8 km South", wrong: ["8 km North", "15 km East", "23 km South-West"] },
          { text: "If North becomes East and West becomes North, what will South become?", ans: "West", wrong: ["North", "East", "South-East"] },
          { text: "A soldier facing East turns 90° clockwise, then 180° anti-clockwise. Which direction is the soldier now facing?", ans: "North", wrong: ["South", "West", "South-East"] }
        ]
        const d = directions[(questionSeed + i) % directions.length]
        const rawOptions = [d.ans, d.wrong[0], d.wrong[1], d.wrong[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: d.text,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: `Following the exact coordinates path confirms the direction is '${d.ans}'.`
        })
        break
      }

      case 4: {
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        const startDayIdx = (questionSeed + i) % 7
        const targetDate = 15 + ((i % 5) * 3)
        const targetDayIdx = (startDayIdx + (targetDate - 1)) % 7
        
        const ansDay = days[targetDayIdx]
        const wrongDays = days.filter(d => d !== ansDay).slice(0, 3)
        const rawOptions = [ansDay, wrongDays[0], wrongDays[1], wrongDays[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: `If the 1st day of a month falls on a ${days[startDayIdx]}, which day of the week will the ${targetDate}th of the same month be?`,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: `Number of days elapsed = ${targetDate} - 1 = ${targetDate - 1} days. Counting ${(targetDate - 1) % 7} days forward from ${days[startDayIdx]} lands on ${ansDay}.`
        })
        break
      }

      case 5: {
        const speedKmh = 54 + ((i % 6) * 18)
        const speedMs = (speedKmh * 5) / 18
        const timeSec = 12 + ((i % 4) * 4)
        const dist = speedMs * timeSec

        const rawOptions = [`${dist} meters`, `${dist + 60} meters`, `${dist - 40} meters`, `${dist + 100} meters`]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: `A military train traveling at ${speedKmh} km/h crosses a signal post in ${timeSec} seconds. What is the length of the train?`,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: `Speed = ${speedKmh} × (5/18) = ${speedMs} m/s. Length = Speed × Time = ${speedMs} × ${timeSec} = ${dist} meters.`
        })
        break
      }

      case 6: {
        const totalMarks = 120 + ((i % 6) * 20)
        const percentage = 65 + ((i % 5) * 5)
        const scored = Math.round((percentage / 100) * totalMarks)

        const rawOptions = [`${scored} marks`, `${scored - 8} marks`, `${scored + 12} marks`, `${scored + 24} marks`]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: `A candidate secured ${percentage}% marks in the initial selection test out of a total of ${totalMarks} marks. How many marks did the candidate score?`,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: `Marks scored = (${percentage} ÷ 100) × ${totalMarks} = ${scored} marks.`
        })
        break
      }

      case 7: {
        const rankPuzzles = [
          { q: "Which rank in the Pakistan Army is equivalent to a 'Squadron Leader' in the PAF?", a: "Major", w: ["Captain", "Lieutenant Colonel", "Brigadier"], exp: "Squadron Leader (PAF), Major (Army), and Lieutenant Commander (Navy) are equivalent OF-3 ranks." },
          { q: "Which rank in the Pakistan Navy corresponds directly to an Army 'Brigadier'?", a: "Commodore", w: ["Captain", "Rear Admiral", "Commander"], exp: "Brigadier (Army), Air Commodore (PAF), and Commodore (Navy) are equivalent 1-star ranks." },
          { q: "What is the highest operational 4-star rank in the Pakistan Air Force?", a: "Air Chief Marshal", w: ["Air Marshal", "Air Vice Marshal", "Air Commodore"], exp: "Air Chief Marshal is the 4-star rank held by the Chief of the Air Staff." },
          { q: "In the Pakistan Army, which rank is immediately senior to 'Major'?", a: "Lieutenant Colonel", w: ["Captain", "Colonel", "Brigadier"], exp: "Ascending order: Captain → Major → Lieutenant Colonel → Colonel." }
        ]
        const r = rankPuzzles[(questionSeed + i) % rankPuzzles.length]
        const rawOptions = [r.a, r.w[0], r.w[1], r.w[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: r.q,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: r.exp
        })
        break
      }

      case 8: {
        const relations = [
          { q: "Pointing to a photograph, a cadet said: 'He is the son of the only son of my grandfather.' How is the person in the photo related to the cadet?", a: "Brother", w: ["Father", "Uncle", "Cousin"], exp: "The only son of grandfather is father; the son of father is the cadet's brother." },
          { q: "A is B's brother. C is A's father. D is C's father. How is A related to D?", a: "Grandson", w: ["Son", "Grandfather", "Brother"], exp: "D is the grandfather of A, so A is the grandson of D." },
          { q: "Introducing a lady, Ali said: 'Her mother is the only daughter of my mother-in-law.' How is the lady related to Ali?", a: "Daughter", w: ["Sister", "Niece", "Wife"], exp: "The only daughter of mother-in-law is Ali's wife; her daughter is Ali's daughter." }
        ]
        const rel = relations[(questionSeed + i) % relations.length]
        const rawOptions = [rel.a, rel.w[0], rel.w[1], rel.w[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: rel.q,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: rel.exp
        })
        break
      }

      case 9: {
        const oddSets = [
          { items: ["Submarine", "Frigate", "Destroyer", "Helicopter"], odd: "Helicopter", exp: "Helicopter is an aircraft; the others are naval warships." },
          { items: ["Mirage", "Thunder JF-17", "F-16", "Al-Khalid"], odd: "Al-Khalid", exp: "Al-Khalid is a main battle tank; the others are combat aircraft." },
          { items: ["Thermometer", "Barometer", "Hygrometer", "Speedometer"], odd: "Speedometer", exp: "Speedometer measures speed; others measure atmospheric variables." },
          { items: ["Peshawar", "Quetta", "Lahore", "Kakul"], odd: "Kakul", exp: "Kakul is an academy town; others are provincial capitals." }
        ]
        const os = oddSets[(questionSeed + i) % oddSets.length]
        const wrongChoices = os.items.filter(item => item !== os.odd)
        const rawOptions = [os.odd, wrongChoices[0], wrongChoices[1], wrongChoices[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: "Identify the word that does NOT belong to the group:",
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: os.exp
        })
        break
      }

      case 10: {
        const analogies = [
          { q: "SOLDIER is to REGIMENT as PILOT is to:", a: "SQUADRON", w: ["AIRCRAFT", "AIRPORT", "FLIGHT"], exp: "Soldiers belong to a regiment; pilots belong to a squadron." },
          { q: "RADAR is to DETECTION as COMPASS is to:", a: "NAVIGATION", w: ["DIRECTION", "ALTITUDE", "PRESSURE"], exp: "Radar is used for detection; compass for navigation." },
          { q: "DOCTOR is to STETHOSCOPE as SOLDIER is to:", a: "RIFLE", w: ["UNIFORM", "BARRACKS", "BULLET"], exp: "Stethoscope is a doctor's tool; rifle is a soldier's primary weapon." }
        ]
        const ana = analogies[(questionSeed + i) % analogies.length]
        const rawOptions = [ana.a, ana.w[0], ana.w[1], ana.w[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: ana.q,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: ana.exp
        })
        break
      }

      default: {
        const vocabBank = [
          { q: "FORTITUDE", ant: "Cowardice", w: ["Courage", "Resilience", "Stamina"], exp: "Fortitude means mental strength in facing adversity; cowardice is the antonym." },
          { q: "VIGILANT", ant: "Negligent", w: ["Alert", "Watchful", "Attentive"], exp: "Vigilant means watchful; negligent means careless." },
          { q: "INTREPID", ant: "Fearful", w: ["Brave", "Dauntless", "Heroic"], exp: "Intrepid means fearless; fearful is the opposite." },
          { q: "STEADFAST", ant: "Fickle", w: ["Loyal", "Firm", "Resolute"], exp: "Steadfast means loyal and unwavering; fickle means changeable." }
        ]
        const v = vocabBank[(questionSeed + i) % vocabBank.length]
        const rawOptions = [v.ant, v.w[0], v.w[1], v.w[2]]
        const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

        questions.push({
          id: qIndex,
          question_text: `Choose the word that is most nearly OPPOSITE in meaning to '${v.q}':`,
          options: shuffled,
          correct_option_index: newCorrectIdx,
          explanation: v.exp
        })
        break
      }
    }
  }

  return questions
}

// ═════════════════════════════════════════════════════════════════════════════
// 3. UNIQUE ACADEMIC SCREENING GENERATOR (50 MCQs / Test)
// ═════════════════════════════════════════════════════════════════════════════
export function getUniqueAcademicQuestions(
  testNumber: number, 
  count: number = 50,
  courseKey: string = 'general'
): Array<{
  id: number
  question_text: string
  options: string[]
  correct_option_index: number
  explanation: string
}> {
  const questions: Array<{
    id: number
    question_text: string
    options: string[]
    correct_option_index: number
    explanation: string
  }> = []

  const courseSalt = stringHash(courseKey)
  const seedBase = (testNumber - 1) * count

  for (let i = 0; i < count; i++) {
    const qIndex = seedBase + i + 1
    const subjectMod = i % 5
    const questionSeed = (courseSalt * 53) + (testNumber * 3000) + (i * 29)

    if (subjectMod === 0) {
      const physicsPool = [
        { q: `What is the standard value of acceleration due to gravity (g) at Earth's surface?`, a: `9.8 m/s²`, w: [`8.9 m/s²`, `10.8 m/s²`, `9.2 m/s²`], exp: `Standard gravitational acceleration g ≈ 9.8 m/s² (or 9.81 m/s²).` },
        { q: `According to Newton's Second Law of Motion, the rate of change of momentum is proportional to:`, a: `Net Applied Force`, w: [`Applied Torque`, `Kinetic Energy`, `Velocity`], exp: `Newton's 2nd Law states F = dp/dt = ma.` },
        { q: `The dimensional formula for Work and Kinetic Energy is:`, a: `[ML²T⁻²]`, w: [`[MLT⁻²]`, `[ML²T⁻¹]`, `[M⁻¹L²T⁻²]`], exp: `Work = Force × Distance = [MLT⁻²][L] = [ML²T⁻²].` },
        { q: `Which electromagnetic radiation has the highest energy and shortest wavelength?`, a: `Gamma Rays`, w: [`X-Rays`, `Ultraviolet`, `Radio Waves`], exp: `Gamma rays carry the highest frequency and energy in the EM spectrum.` },
        { q: `The SI unit of Electrical Capacitance is:`, a: `Farad`, w: [`Henry`, `Weber`, `Tesla`], exp: `Capacitance C = Q/V is measured in Farads (F).` },
        { q: "Which quantity is the rate of doing work?", a: "Power", w: ["Energy", "Force", "Momentum"], exp: "Power = work / time." },
        { q: "A resistor carries 2 A with 6 V across it. What is its resistance?", a: "3 Ω", w: ["12 Ω", "4 Ω", "8 Ω"], exp: "R = V / I = 6 / 2 = 3 Ω." },
        { q: "Which quantity is measured in newtons?", a: "Force", w: ["Energy", "Power", "Electric charge"], exp: "The newton is the SI unit of force." },
        { q: "What happens to kinetic energy when speed doubles at constant mass?", a: "It becomes four times larger", w: ["It doubles", "It stays the same", "It halves"], exp: "Kinetic energy is proportional to the square of speed." },
        { q: "Which device converts mechanical energy into electrical energy?", a: "Generator", w: ["Transformer", "Resistor", "Capacitor"], exp: "A generator uses mechanical motion to produce electrical energy." }
      ]
      const item = physicsPool[(courseSalt + testNumber + Math.floor(i / 5)) % physicsPool.length]
      const rawOptions = [item.a, item.w[0], item.w[1], item.w[2]]
      const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

      questions.push({
        id: qIndex,
        question_text: item.q,
        options: shuffled,
        correct_option_index: newCorrectIdx,
        explanation: item.exp
      })
    } else if (subjectMod === 1) {
      const mathPool = [
        { q: `The derivative of sin(x) with respect to x is:`, a: `cos(x)`, w: [`-cos(x)`, `tan(x)`, `-sin(x)`], exp: `d/dx[sin(x)] = cos(x).` },
        { q: `If the determinant of a square matrix A is zero (|A| = 0), the matrix is termed:`, a: `Singular Matrix`, w: [`Non-Singular Matrix`, `Identity Matrix`, `Diagonal Matrix`], exp: `A matrix whose determinant is 0 has no inverse and is called a singular matrix.` },
        { q: `The fundamental identity sin²(θ) + cos²(θ) is identically equal to:`, a: `1`, w: [`0`, `tan(θ)`, `2`], exp: `This is the fundamental Pythagorean identity of trigonometry.` },
        { q: `The slope of any horizontal line parallel to the X-axis is:`, a: `0`, w: [`1`, `Undefined (∞)`, `-1`], exp: `Horizontal lines have zero vertical change (Δy = 0), so slope m = 0.` },
        { q: `The solution set of the algebraic equation x² - 25 = 0 is:`, a: `{±5}`, w: [`{5}`, `{±10}`, `{±25}`], exp: `x² = 25 ⇒ x = ±√25 = ±5.` },
        { q: "What is 15% of 200?", a: "30", w: ["15", "20", "35"], exp: "0.15 × 200 = 30." },
        { q: "If 3x + 4 = 19, what is x?", a: "5", w: ["4", "6", "7"], exp: "3x = 15, so x = 5." },
        { q: "What is the area of a triangle with base 8 and height 5?", a: "20", w: ["40", "13", "26"], exp: "Area = (1/2) × base × height." },
        { q: "What is 2 to the fifth power?", a: "32", w: ["10", "16", "64"], exp: "2 × 2 × 2 × 2 × 2 = 32." },
        { q: "What is the mean of 4, 6, 8 and 10?", a: "7", w: ["6", "8", "9"], exp: "The sum is 28 and there are four numbers." }
      ]
      const item = mathPool[(courseSalt + testNumber + Math.floor(i / 5)) % mathPool.length]
      const rawOptions = [item.a, item.w[0], item.w[1], item.w[2]]
      const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

      questions.push({
        id: qIndex,
        question_text: item.q,
        options: shuffled,
        correct_option_index: newCorrectIdx,
        explanation: item.exp
      })
    } else if (subjectMod === 2) {
      const engPool = [
        { q: `Complete the sentence: The officer was congratulated ______ his outstanding valor.`, a: `on`, w: [`for`, `with`, `at`], exp: `The appropriate preposition after 'congratulate' is 'on'.` },
        { q: `Choose the correct passive voice: 'The cadets raised the national flag.'`, a: `The national flag was raised by the cadets.`, w: [`The national flag is raised by the cadets.`, `The national flag had been raised.`, `The cadets were raising the flag.`], exp: `Past simple active ('raised') becomes 'was raised' in the passive voice.` },
        { q: `Select the correct synonym for 'METICULOUS':`, a: `Extremely careful and precise`, w: [`Careless`, `Aggressive`, `Sluggish`], exp: `Meticulous means showing great attention to detail; very careful and precise.` },
        { q: `Complete with the correct preposition: 'She has been serving here ______ 2021.'`, a: `since`, w: [`for`, `from`, `during`], exp: `'Since' is used to denote a specific starting point in past time (2021).` },
        { q: `Identify the correctly spelled military rank:`, a: `Lieutenant`, w: [`Leutenant`, `Lieutenent`, `Leftenant`], exp: `'Lieutenant' is the correct standard spelling.` },
        { q: "Choose the grammatically correct sentence.", a: "She goes to school every day.", w: ["She go to school every day.", "She going to school every day.", "She gone to school every day."], exp: "Third-person singular present simple takes -s." },
        { q: "Choose the antonym of temporary.", a: "Permanent", w: ["Brief", "Momentary", "Short-lived"], exp: "Permanent means lasting, the opposite of temporary." },
        { q: "Fill in the blank: They have _____ the task.", a: "completed", w: ["complete", "completing", "completes"], exp: "Present perfect uses have + past participle." },
        { q: "Choose the correct article: _____ hour had passed.", a: "An", w: ["A", "Thee", "No article"], exp: "Hour starts with a vowel sound." },
        { q: "Choose the plural form of child.", a: "Children", w: ["Childs", "Childes", "Childrens"], exp: "Children is the irregular plural of child." }
      ]
      const item = engPool[(courseSalt + testNumber + Math.floor(i / 5)) % engPool.length]
      const rawOptions = [item.a, item.w[0], item.w[1], item.w[2]]
      const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

      questions.push({
        id: qIndex,
        question_text: item.q,
        options: shuffled,
        correct_option_index: newCorrectIdx,
        explanation: item.exp
      })
    } else if (subjectMod === 3) {
      const chemPool = [
        { q: `The pH value of pure neutral water at 25°C is:`, a: `7.0`, w: [`5.5`, `8.5`, `0.0`], exp: `Pure neutral water has equal concentrations of H+ and OH- ions, yielding pH = 7.0.` },
        { q: `Avogadro's constant (particles per mole) is approximately equal to:`, a: `6.022 × 10²³`, w: [`6.022 × 10²²`, `3.00 × 10⁸`, `1.602 × 10⁻¹⁹`], exp: `Avogadro's number NA ≈ 6.022 × 10²³ mol⁻¹.` },
        { q: `Which of the following is chemically classified as an inert (noble) gas?`, a: `Helium`, w: [`Nitrogen`, `Oxygen`, `Chlorine`], exp: `Helium (He) has a fully stable valence shell and is chemically unreactive.` },
        { q: `The typical oxidation number of Oxygen in standard water (H₂O) is:`, a: `-2`, w: [`+2`, `-1`, `0`], exp: `Oxygen gains two electrons from hydrogen atoms, exhibiting an oxidation state of -2.` },
        { q: "What is the chemical symbol for sodium?", a: "Na", w: ["S", "So", "N"], exp: "Na is the symbol for sodium." },
        { q: "What is the atomic number equal to?", a: "Number of protons", w: ["Number of neutrons", "Number of nucleons", "Mass in grams"], exp: "Atomic number counts protons." },
        { q: "Which process separates a dissolved solid from water by removing the solvent?", a: "Evaporation", w: ["Filtration", "Magnetism", "Decantation"], exp: "Evaporation removes solvent and leaves dissolved solids." },
        { q: "Which particle has a negative electric charge?", a: "Electron", w: ["Proton", "Neutron", "Alpha particle"], exp: "Electrons carry negative charge." },
        { q: "What is a substance that speeds a reaction without being consumed called?", a: "Catalyst", w: ["Solvent", "Product", "Indicator"], exp: "A catalyst increases reaction rate without net consumption." },
        { q: "Which formula represents carbon dioxide?", a: "CO₂", w: ["CO", "C₂O", "O₂"], exp: "Each carbon dioxide molecule contains one carbon and two oxygen atoms." }
      ]
      const item = chemPool[(courseSalt + testNumber + Math.floor(i / 5)) % chemPool.length]
      const rawOptions = [item.a, item.w[0], item.w[1], item.w[2]]
      const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

      questions.push({
        id: qIndex,
        question_text: item.q,
        options: shuffled,
        correct_option_index: newCorrectIdx,
        explanation: item.exp
      })
    } else {
      const gkPool = [
        { q: `The highest military decoration of the Islamic Republic of Pakistan is:`, a: `Nishan-e-Haider`, w: [`Hilal-e-Jurat`, `Sitara-e-Jurat`, `Tamgha-e-Basalat`], exp: `Nishan-e-Haider is Pakistan's highest military gallantry award.` },
        { q: `In which year did Pakistan conduct its historic nuclear tests (Youm-e-Takbeer)?`, a: `1998`, w: [`1974`, `1988`, `2002`], exp: `Pakistan became a declared nuclear power following tests in Chagai on May 28, 1998.` },
        { q: `The Pakistan Military Academy (PMA) is situated at:`, a: `Kakul, Abbottabad`, w: [`Risalpur`, `Rawalpindi`, `Nowshera`], exp: `PMA Kakul was established in October 1947 in Abbottabad.` },
        { q: `The PAF College of Aeronautical Engineering (CAE) is located at:`, a: `Risalpur`, w: [`Kamra`, `Chaklala`, `Sargodha`], exp: `CAE is part of the Pakistan Air Force Academy at Risalpur.` },
        { q: `What is the height of Mount K2 (Godwin-Austen), Pakistan's highest peak?`, a: `8,611 meters`, w: [`8,126 meters`, `8,047 meters`, `8,848 meters`], exp: `K2 is the world's 2nd highest peak at 8,611 meters (28,251 ft).` },
        { q: "What is the capital of Pakistan?", a: "Islamabad", w: ["Lahore", "Karachi", "Peshawar"], exp: "Islamabad is the national capital." },
        { q: "What is the largest ocean on Earth?", a: "Pacific Ocean", w: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], exp: "The Pacific is the largest ocean." },
        { q: "How many minutes are in two hours?", a: "120", w: ["60", "100", "180"], exp: "Two hours contain 2 × 60 minutes." },
        { q: "Which planet is closest to the Sun?", a: "Mercury", w: ["Venus", "Earth", "Mars"], exp: "Mercury is the innermost planet." },
        { q: "Which direction is opposite to east?", a: "West", w: ["North", "South", "Northeast"], exp: "West is opposite east." }
      ]
      const item = gkPool[(courseSalt + testNumber + Math.floor(i / 5)) % gkPool.length]
      const rawOptions = [item.a, item.w[0], item.w[1], item.w[2]]
      const { shuffled, newCorrectIdx } = shuffleWithCorrectIndex(rawOptions, 0, questionSeed)

      questions.push({
        id: qIndex,
        question_text: item.q,
        options: shuffled,
        correct_option_index: newCorrectIdx,
        explanation: item.exp
      })
    }
  }

  return questions
}
