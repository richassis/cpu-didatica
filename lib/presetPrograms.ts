import type { Locale } from "@/lib/locale";

/**
 * An example program, written once per language: the comments and the label
 * names are translated, the instructions and data are the same, so every
 * version assembles to the same words.
 */
export interface PresetProgram {
  id: string;
  name: Readonly<Record<Locale, string>>;
  source: Readonly<Record<Locale, string>>;
}

// The Portuguese texts are the course's own example programs, kept as written
// (spacing, `LDAi`, commented-out alternatives in hex and binary). The English
// texts follow the same layout.

const BASICO_PT = `\
; Demonstra: Carga Imediata, Operações ULA e Uso Memória
; Resultado: R2=16, R3=4, mem[SOMA]=16, mem[DIFF]=4

.data   ; ÁREA DE DADOS (Declaração VARIÁVEIS)

SOMA:   DB    0     ; Resultado R0 + R1
DIFF:   DB    0     ; Resultado R0 - R1

.code   ; ÁREA DE CÓDIGO (INSTRUÇÕES do Programa)

INICIO: LDAi  R0, 10         ; R0 = 10
        LDAi  R1, 06         ; R1 = 06

        ADD   R0, R1, R2     ; R2 = R0 + R1 = 16
        SUB   R0, R1, R3     ; R3 = R0 - R1 = 04

        STA   R2, SOMA       ; mem[SOMA] = 16
        STA   R3, DIFF       ; mem[DIFF] = 04

TESTE:  LDA   R4, SOMA       ; R4 = mem[SOMA] = 16
        SUB   R4, R2, R5     ; R5 = R4 - R2 (deve ser ZERO)
        JZ    FIM            ; SE Correto
        JMP   INICIO         ; SE Errado (mas nunca será)

FIM:    HLT                  ; Término Programa
`;

const FOR_CONTADOR_PT = `\
; Demonstra: Laço DO { CNT++; } WHILE (CNT != END) usando ADD, SUB e JZ
; Resultado: R0=5, mem[CNT]=5 - Conta de 1 a 5

.data

CNT:    DB    1      ; Valor Inicial Contador
END:    DB    5      ; Valor Final Contador

.code

        LDA   R0, CNT        ; R0 = CNT
        LDA   R1, END        ; R1 = END

        LDAi  R2, 1          ; R2 = 1  IMEDIATO em DECIMAL
       ;LDAi  R2, 0x01       ;         IMEDIATO em HEXADECIMAL
       ;LDAi  R2, 0b00000001 ;         IMEDIATO em BINÁRIO


CONTA:  ADD   R0, R2, R0     ; R0 = R0 + 1
        STA   R0, CNT        ; Salva Contador na Memória
        SUB   R1, R0, R3     ; R3 = END - R0
        JZ    FIM            ; Se END = R0, Termina
        JMP   CONTA

FIM:    HLT
`;

const IF_THEN_ELSE_PT = `\
; Demonstra: Comparacao N1 e N2, marca 1 na variável correspondente
; Resultado: com N1=3 e N2=4, mem[NmenorN2]=1

.data

 N1:       DB    3                    ; DECLARACAO em DECIMAL
;N1:       DB    0x0003               ; DECLARACAO em HEXADECIMAL
;N1:       DB    0b0000000000000011   ; DECLARACAO em BINÁRIO

 N2:       DB    4
 NmenorN2: DB    0        ; 1 se N1 < N2
 NmaiorN2: DB    0        ; 1 se N1 > N2
 NigualN2: DB    0        ; 1 se N1 = N2

.code

         LDA   R1, N1         ; R1 = N1
         LDA   R2, N2         ; R2 = N2
         LDAi  R3, 1          ; R3 = 1 (Constante Imediata)

TESTA:   SUB   R2, R1, R0     ; R0 = N2 - N1
         JZ    IGUAL          ; Salta SE N2 = N1
         JN    MAIOR          ; Salta SE N2 < N1

MENOR:   STA   R3, NmenorN2   ; NmenorN2 = 1 pois N1 < N2
         JMP   FIM

MAIOR:   STA   R3, NmaiorN2   ; NmaiorN2 = 1 pois N1 > N2
         JMP   FIM

IGUAL:   STA   R3, NigualN2   ; NigualN2 = 1 pois N1 = N2

FIM:     HLT
`;

const DESVIOS_PT = `\
; Demonstra: Teste JZ (se ZERO), JN (se NEGATIVO) e JMP (INCONDICIONAL)
; Resultado: mem[OK]=1

.data

OK:       DB    0     ; 1 = CORRETO
                      ; 0 = ERRADO
.code

TesteJZ:  LDAi  R0, 0         ; R0 = 0
          SUB   R0, R0, R1    ; R1 = 0 - 0 = 0
          JZ    TesteJN       ; Deve Saltar (ZERO)
          HLT                 ; ERRADO (OK = 0)

TesteJN:  LDAi  R2, 5         ; R2 = 5
          LDAi  R3, 10        ; R3 = 10
          SUB   R2, R3, R4    ; R4 = 5 - 10 < 0
          JN    TesteJMP      ; Deve Saltar (NEGATIVO)
          HLT                 ; ERRADO (OK = 0)

TesteJMP: JMP   Sucesso       ; Deve Saltar (INCONDICIONAL)
          HLT                 ; ERRADO (OK = 0)

Sucesso:  LDAi  R7, 1         ; R7 = 1
          STA   R7, OK        ; OK = R7
          HLT                 ; CORRETO (OK = 1)
`;

const LOGICO_PT = `\
; Demonstra: AND, OR e NOT com padrões de bits de 16 bits
; Resultado: AND=17, OR=119, NOT=−86 (0xFFAA)

.data

RES_AND:  DB    0     ; Resultado R0 AND R1
RES_OR:   DB    0     ; Resultado R0 OR R1
RES_NOT:  DB    0     ; Resultado NOT R0

.code

INPUT:    LDAi  R0, 0b01010101    ; R0 = 85 = 0x55 = 0b01010101
          LDAi  R1, 0b00110011    ; R1 = 51 = 0x33 = 0b00110011

LOGIC:    AND   R0, R1, R2        ; R2 = 0b0000000000010001 = +017
          OR    R0, R1, R3        ; R3 = 0b0000000001110111 = +119
          NOT   R0, R4            ; R4 = 0b1111111110101010 = −086

OUTPUT:   STA   R2, RES_AND       ; mem[RES_AND] = R2
          STA   R3, RES_OR        ; mem[RES_OR]  = R3
          STA   R4, RES_NOT       ; mem[RES_NOT] = R4

END:      HLT
`;

const BASICO_EN = `\
; Shows: Immediate Load, ALU Operations and Memory Use
; Result: R2=16, R3=4, mem[SUM]=16, mem[DIFF]=4

.data   ; DATA AREA (VARIABLE Declarations)

SUM:    DB    0     ; Result R0 + R1
DIFF:   DB    0     ; Result R0 - R1

.code   ; CODE AREA (Program INSTRUCTIONS)

START:  LDAi  R0, 10         ; R0 = 10
        LDAi  R1, 06         ; R1 = 06

        ADD   R0, R1, R2     ; R2 = R0 + R1 = 16
        SUB   R0, R1, R3     ; R3 = R0 - R1 = 04

        STA   R2, SUM        ; mem[SUM] = 16
        STA   R3, DIFF       ; mem[DIFF] = 04

CHECK:  LDA   R4, SUM        ; R4 = mem[SUM] = 16
        SUB   R4, R2, R5     ; R5 = R4 - R2 (must be ZERO)
        JZ    DONE           ; IF Correct
        JMP   START          ; IF Wrong (but it never will be)

DONE:   HLT                  ; End of Program
`;

const FOR_CONTADOR_EN = `\
; Shows: Loop DO { CNT++; } WHILE (CNT != END) using ADD, SUB and JZ
; Result: R0=5, mem[CNT]=5 - Counts from 1 to 5

.data

CNT:    DB    1      ; Counter Initial Value
END:    DB    5      ; Counter Final Value

.code

        LDA   R0, CNT        ; R0 = CNT
        LDA   R1, END        ; R1 = END

        LDAi  R2, 1          ; R2 = 1  IMMEDIATE in DECIMAL
       ;LDAi  R2, 0x01       ;         IMMEDIATE in HEXADECIMAL
       ;LDAi  R2, 0b00000001 ;         IMMEDIATE in BINARY


COUNT:  ADD   R0, R2, R0     ; R0 = R0 + 1
        STA   R0, CNT        ; Store Counter in Memory
        SUB   R1, R0, R3     ; R3 = END - R0
        JZ    DONE           ; If END = R0, Stop
        JMP   COUNT

DONE:   HLT
`;

const IF_THEN_ELSE_EN = `\
; Shows: Compares N1 and N2, writes 1 to the matching variable
; Result: with N1=3 and N2=4, mem[N1_LT_N2]=1

.data

 N1:       DB    3                    ; DECLARATION in DECIMAL
;N1:       DB    0x0003               ; DECLARATION in HEXADECIMAL
;N1:       DB    0b0000000000000011   ; DECLARATION in BINARY

 N2:       DB    4
 N1_LT_N2: DB    0        ; 1 if N1 < N2
 N1_GT_N2: DB    0        ; 1 if N1 > N2
 N1_EQ_N2: DB    0        ; 1 if N1 = N2

.code

         LDA   R1, N1         ; R1 = N1
         LDA   R2, N2         ; R2 = N2
         LDAi  R3, 1          ; R3 = 1 (Immediate Constant)

TEST:    SUB   R2, R1, R0     ; R0 = N2 - N1
         JZ    EQUAL          ; Branch IF N2 = N1
         JN    GREATER        ; Branch IF N2 < N1

LESS:    STA   R3, N1_LT_N2   ; N1_LT_N2 = 1 since N1 < N2
         JMP   DONE

GREATER: STA   R3, N1_GT_N2   ; N1_GT_N2 = 1 since N1 > N2
         JMP   DONE

EQUAL:   STA   R3, N1_EQ_N2   ; N1_EQ_N2 = 1 since N1 = N2

DONE:    HLT
`;

const DESVIOS_EN = `\
; Shows: Tests JZ (if ZERO), JN (if NEGATIVE) and JMP (UNCONDITIONAL)
; Result: mem[OK]=1

.data

OK:       DB    0     ; 1 = CORRECT
                      ; 0 = WRONG
.code

TestJZ:   LDAi  R0, 0         ; R0 = 0
          SUB   R0, R0, R1    ; R1 = 0 - 0 = 0
          JZ    TestJN        ; Must Branch (ZERO)
          HLT                 ; WRONG (OK = 0)

TestJN:   LDAi  R2, 5         ; R2 = 5
          LDAi  R3, 10        ; R3 = 10
          SUB   R2, R3, R4    ; R4 = 5 - 10 < 0
          JN    TestJMP       ; Must Branch (NEGATIVE)
          HLT                 ; WRONG (OK = 0)

TestJMP:  JMP   Success       ; Must Branch (UNCONDITIONAL)
          HLT                 ; WRONG (OK = 0)

Success:  LDAi  R7, 1         ; R7 = 1
          STA   R7, OK        ; OK = R7
          HLT                 ; CORRECT (OK = 1)
`;

const LOGICO_EN = `\
; Shows: AND, OR and NOT on 16-bit bit patterns
; Result: AND=17, OR=119, NOT=−86 (0xFFAA)

.data

RES_AND:  DB    0     ; Result R0 AND R1
RES_OR:   DB    0     ; Result R0 OR R1
RES_NOT:  DB    0     ; Result NOT R0

.code

INPUT:    LDAi  R0, 0b01010101    ; R0 = 85 = 0x55 = 0b01010101
          LDAi  R1, 0b00110011    ; R1 = 51 = 0x33 = 0b00110011

LOGIC:    AND   R0, R1, R2        ; R2 = 0b0000000000010001 = +017
          OR    R0, R1, R3        ; R3 = 0b0000000001110111 = +119
          NOT   R0, R4            ; R4 = 0b1111111110101010 = −086

OUTPUT:   STA   R2, RES_AND       ; mem[RES_AND] = R2
          STA   R3, RES_OR        ; mem[RES_OR]  = R3
          STA   R4, RES_NOT       ; mem[RES_NOT] = R4

END:      HLT
`;

export const PRESET_PROGRAMS: readonly PresetProgram[] = [
  { id: "basico",  name: { pt: "Exemplo Básico", en: "Basic Example" },          source: { pt: BASICO_PT, en: BASICO_EN } },
  { id: "for",     name: { pt: "FOR — Contador", en: "FOR — Counter" },          source: { pt: FOR_CONTADOR_PT, en: FOR_CONTADOR_EN } },
  { id: "if-else", name: { pt: "IF-THEN-ELSE", en: "IF-THEN-ELSE" },             source: { pt: IF_THEN_ELSE_PT, en: IF_THEN_ELSE_EN } },
  { id: "desvios", name: { pt: "Desvios", en: "Branches" },                      source: { pt: DESVIOS_PT, en: DESVIOS_EN } },
  { id: "logico",  name: { pt: "Instruções Lógicas", en: "Logic Instructions" }, source: { pt: LOGICO_PT, en: LOGICO_EN } },
];

/**
 * The example whose text this is, in any language — an example stays the same
 * example after a language switch, until the student edits it.
 */
export function findPresetBySource(source: string): PresetProgram | undefined {
  return PRESET_PROGRAMS.find((p) => Object.values(p.source).includes(source));
}
