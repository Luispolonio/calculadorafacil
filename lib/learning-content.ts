export type Checkpoint = {
  latex?: string;
  workedSteps?: { title: string; explanation: string; latex?: string }[];
  question: string;
  options: string[];
  answer: string;
  hint: string;
  explanation: string;
};
export type LearningContent = {
  purpose: string;
  reasoning: string;
  pitfall: string;
  checkpoint: Checkpoint;
};
function lesson(purpose: string, reasoning: string, pitfall: string, question: string, answer: string, wrong: [string,string], hint: string, explanation: string): LearningContent {
  // Vary answer position without randomness during rendering or hydration.
  const options = [answer, ...wrong];
  const shift = question.length % options.length;
  return { purpose, reasoning, pitfall, checkpoint: { question, answer, options: [...options.slice(shift), ...options.slice(0,shift)], hint, explanation } };
}
export const learningContent: Record<string, LearningContent> = {
  'ecuaciones-lineales': lesson(
    'Imagina una balanza: una ecuación afirma que los dos lados representan la misma cantidad. Despejar consiste en descubrir qué valor mantiene ese equilibrio. Puedes usarlo para hallar un precio desconocido, repartir un presupuesto o calcular cuántas unidades necesitas.',
    'Empieza reuniendo los términos con x en un lado y los números en el otro. Cada operación debe aplicarse a ambos miembros: restar elimina una suma; dividir elimina una multiplicación. Antes de dividir por el coeficiente de x, comprueba que no sea cero. Al terminar, sustituye tu respuesta en la ecuación original: ambos lados deben coincidir.',
    '«Pasar al otro lado cambiando el signo» es un atajo para hacer la misma operación a ambos lados. Comprender esa operación evita equivocarse con signos negativos y paréntesis.',
    'En 4x + 8 = 20, ¿cuánto vale x?', '3', ['7','−3'], 'Primero resta 8 en los dos miembros.', 'Restamos 8: 4x = 12. Dividimos entre 4: x = 3. Comprobación: 4 × 3 + 8 = 20.'),
  'ecuaciones-cuadraticas': lesson(
    'Una ecuación cuadrática contiene una incógnita elevada al cuadrado. Aparece al calcular áreas, describir trayectorias o buscar cuándo una parábola corta el eje horizontal. Resolverla significa encontrar todos los valores que hacen cero el polinomio, no solo el primero que parezca funcionar.',
    'Ordena la expresión como ax² + bx + c = 0, identificando los coeficientes con sus signos. Calcula primero el discriminante b² − 4ac. Su signo anticipa el resultado: positivo da dos raíces reales, cero una raíz doble y negativo dos raíces complejas conjugadas. Después aplica las dos ramas de la fórmula y verifica cada raíz por sustitución. Si a es cero, el problema deja de ser cuadrático.',
    'En la fórmula general, todo el numerador se divide entre 2a. Escribe paréntesis y conserva las dos posibilidades del símbolo ±. Una raíz doble no significa que no exista solución.',
    'Si el discriminante vale 0 y a no es cero, ¿qué ocurre?', 'Hay una raíz real doble', ['No hay raíces','Hay dos raíces reales distintas'], 'Piensa qué sucede con +√0 y −√0.', 'Ambas ramas dan −b/(2a). La parábola toca el eje horizontal en un único punto, que es una raíz de multiplicidad dos.'),
  'ecuaciones-cubicas': lesson(
    'Una cúbica tiene como término de mayor grado ax³, con a distinto de cero. Puede modelar volúmenes o relaciones no lineales. Tiene tres raíces contando multiplicidades en los complejos; con coeficientes reales siempre existe al menos una raíz real, aunque no todas las raíces tengan por qué ser distintas.',
    'Antes de usar una fórmula general, busca una factorización sencilla. Si encuentras una raíz r, el factor x − r divide al polinomio y queda una cuadrática. La calculadora utiliza procedimientos numéricos para los casos generales. Comprueba los resultados evaluando el polinomio: un número cercano a cero indica una buena aproximación, pero el tamaño del error debe interpretarse según la escala de los coeficientes.',
    'Una gráfica puede ocultar raíces muy próximas o mostrar solo una parte del eje. No concluyas cuántas raíces hay mirando únicamente la ventana visible.',
    '¿Cuál es una raíz de x³ − 8 = 0?', '2', ['8','−2'], 'Busca el número que elevado al cubo da 8.', '2³ = 8, así que 2³ − 8 = 0. Esto identifica la raíz real; las otras dos raíces son complejas.'),
  'sistemas-lineales': lesson(
    'Un sistema busca valores que satisfagan varias ecuaciones a la vez. Cada ecuación aporta una restricción: dos rectas pueden cortarse en un punto, ser paralelas o representar la misma recta. Esta idea permite combinar precios, cantidades y condiciones de un mismo problema.',
    'Coloca siempre las incógnitas en el mismo orden y separa los términos independientes. La eliminación suma múltiplos de filas para cancelar incógnitas sin cambiar las soluciones. Un pivote permite despejar; una fila con todos los coeficientes cero debe analizarse: si exige 0 = un número no nulo, el sistema es incompatible. Si solo expresa 0 = 0, puede haber variables libres.',
    'Un determinante cero no significa siempre que no haya solución: también puede haber infinitas. Comprueba cualquier solución en todas las ecuaciones originales.',
    'Si x + y = 5 y x − y = 1, ¿cuánto vale x?', '3', ['2','6'], 'Suma las ecuaciones para eliminar y.', 'Al sumar obtenemos 2x = 6, luego x = 3. Sustituyendo, y = 2; ambos valores cumplen las dos ecuaciones.'),
  'inecuaciones': lesson(
    'Una inecuación describe un conjunto de valores permitidos: un presupuesto máximo, una edad mínima o una distancia que debe superarse. A diferencia de una ecuación, la respuesta suele ser un intervalo y no un único número.',
    'Puedes sumar o restar la misma cantidad en ambos lados sin cambiar el sentido de la desigualdad. Multiplicar o dividir por un número positivo también lo conserva. Si el número es negativo, debes invertir el signo: el orden de los números se invierte. Representa al final si el extremo se incluye, usando ≤ o ≥, o se excluye, usando < o >.',
    'No dividas por una expresión cuyo signo desconoces sin separar casos. Para comprobar un intervalo, prueba un valor interior y otro exterior.',
    'Al dividir −2x < 6 entre −2, ¿qué resulta?', 'x > −3', ['x < −3','x > 3'], 'Dividir entre un número negativo invierte el orden.', 'El cociente 6/(−2) es −3 y < cambia a >. Por ejemplo x = 0 cumple la original: 0 < 6.'),
  'numeros-complejos': lesson(
    'Los números complejos amplían los reales con i, definido por i² = −1. Un número a + bi tiene una parte real y otra imaginaria. Puedes interpretarlo como un punto del plano; su módulo mide la distancia al origen.',
    'Para sumar, agrupa por separado las partes reales e imaginarias. Para multiplicar, distribuye todos los términos y reemplaza i² por −1. Para dividir, multiplica numerador y denominador por el conjugado del denominador: cambia el signo de su parte imaginaria. Así el denominador se vuelve real. El procedimiento solo es válido si ese denominador complejo no es cero.',
    'El módulo de a + bi es √(a² + b²), no a + b. No confundas el conjugado a − bi con el opuesto −a − bi.',
    '¿Cuánto vale (1 + i)(1 − i)?', '2', ['0','2i'], 'Desarrolla el producto y usa i² = −1.', 'El producto es 1 − i + i − i² = 1 − (−1) = 2. Las partes imaginarias se cancelan.'),
  'matrices': lesson(
    'Una matriz organiza números por filas y columnas. Sirve para representar sistemas, transformaciones y datos. Sus dimensiones importan: una matriz de dos filas y tres columnas no se comporta como una de tres filas y dos columnas.',
    'En una matriz cuadrada, el determinante informa sobre la posibilidad de invertir la transformación. Para una matriz 2 × 2 con filas (a,b) y (c,d), el determinante es ad − bc. Si es distinto de cero, existe inversa. Si vale cero, hay dependencia entre filas o columnas y no se puede recuperar de manera única toda la información de entrada.',
    'La multiplicación de matrices no es multiplicar casillas correspondientes, y normalmente AB es distinto de BA. Al introducir datos, respeta el orden de filas y columnas.',
    '¿Cuál es el determinante de la matriz con filas (2,1) y (3,4)?', '5', ['11','−5'], 'Calcula el producto de la diagonal principal menos el de la otra.', '2 × 4 − 1 × 3 = 8 − 3 = 5. Al ser distinto de cero, esta matriz tiene inversa.'),
  'potencias-radicales': lesson(
    'Una potencia expresa una multiplicación repetida y una raíz busca un número que produce cierta potencia. Estas operaciones ayudan a trabajar con escalas, áreas, volúmenes y cantidades muy grandes o pequeñas.',
    'Al multiplicar potencias de la misma base se suman exponentes; al dividir, se restan, siempre que la base del denominador no sea cero. Un exponente negativo indica el recíproco: 2⁻³ = 1/2³. La raíz cuadrada principal es no negativa. Por eso √(x²) es |x| en los reales: elevar al cuadrado pierde el signo original.',
    'Las potencias no se distribuyen sobre una suma: (a + b)² incluye el término 2ab. Distingue −3² = −9 de (−3)² = 9.',
    '¿Cuánto vale 2⁻³?', '1/8', ['−8','−6'], 'Un exponente negativo convierte la potencia en su recíproco.', '2⁻³ = 1/(2³) = 1/8. El signo negativo está en el exponente y no vuelve negativo el resultado.'),
  'logaritmos': lesson(
    'Un logaritmo responde una pregunta: ¿a qué exponente hay que elevar la base para obtener este número? Es la operación inversa de una potencia. Sirve para comparar escalas y calcular el tiempo necesario en procesos de crecimiento exponencial.',
    'En log_b(a), a es el argumento y b es la base. Para trabajar en los reales necesitas a > 0, b > 0 y b ≠ 1. El cambio de base calcula ln(a)/ln(b), porque si bˣ = a, al tomar logaritmos se obtiene x ln(b) = ln(a). Si la base está entre cero y uno, la función es decreciente: un logaritmo negativo puede ser perfectamente válido.',
    'El logaritmo de una suma no es la suma de logaritmos. La propiedad log(ab) = log(a) + log(b) se aplica a productos de argumentos positivos con la misma base.',
    '¿Cuánto vale log₂(1/8)?', '−3', ['3','−8'], 'Escribe 1/8 como una potencia de 2.', 'Como 2⁻³ = 1/8, el exponente buscado es −3. El argumento es positivo, por lo que el logaritmo real existe.'),
  'derivadas': lesson(
    'La derivada mide cómo cambia una función cerca de un punto. Geométricamente es la pendiente de la recta tangente; en un movimiento, la derivada de la posición respecto al tiempo es la velocidad instantánea. No es lo mismo que el cambio medio en un intervalo.',
    'Identifica primero la estructura de la expresión: suma, producto, cociente o composición. En una composición se aplica la regla de la cadena: deriva la función exterior y multiplica por la derivada interior. Luego simplifica y revisa el dominio. Una derivada cero es una pista de un punto estacionario, pero no garantiza un máximo ni un mínimo.',
    'La derivada de un producto no es el producto de las derivadas. En expresiones trigonométricas, las reglas habituales presuponen ángulos medidos en radianes.',
    '¿Cuál es la derivada de (3x + 1)²?', '6(3x + 1)', ['2(3x + 1)','6x'], 'Deriva la potencia y multiplica por la derivada de 3x + 1.', 'La regla de la cadena da 2(3x + 1) × 3 = 6(3x + 1). El factor 3 procede de la función interior.'),
  'integrales': lesson(
    'Integrar permite acumular cantidades: a partir de una velocidad puedes obtener un desplazamiento. Una integral indefinida busca una familia de primitivas. Una integral definida produce una acumulación con signo entre dos límites.',
    'Para integrar xⁿ, cuando n ≠ −1, aumenta el exponente en uno y divide entre ese nuevo exponente. El caso 1/x requiere ln|x| en intervalos que no crucen cero. Añade una constante C en las integrales indefinidas. Si conoces una primitiva F y se cumplen las condiciones del teorema fundamental, una integral definida se calcula como F(b) − F(a). Verifica la primitiva derivándola.',
    'La integral definida no siempre es el área geométrica total: las regiones bajo el eje aportan cantidades negativas. Un método numérico tampoco convierte automáticamente una integral impropia en convergente.',
    '¿Cuánto vale la integral de 2x entre 0 y 2?', '4', ['2','8'], 'Una primitiva de 2x es x².', 'Evaluamos x² en los límites: 2² − 0² = 4. No se añade C al valor final de la integral definida.'),
  'limites': lesson(
    'Un límite describe a qué valor se aproxima una función cuando su entrada se acerca a un punto. La función puede no estar definida justo allí: nos interesa el comportamiento alrededor. Esta distinción es la base de continuidad, derivadas e integrales.',
    'Prueba primero la sustitución cuando la expresión sea continua en el punto. Si aparece 0/0, no has obtenido una respuesta: necesitas transformar la expresión. Factorizar puede revelar un factor cancelable fuera del punto problemático. Compara siempre los límites izquierdo y derecho. Solo existe un límite bilateral finito si ambos coinciden.',
    'Evaluar unos pocos números cercanos da evidencia, no una demostración. Una tabla puede ocultar oscilaciones o cambios muy rápidos cerca del punto.',
    '¿Cuál es el límite de (x² − 1)/(x − 1) cuando x tiende a 1?', '2', ['0','No existe porque sale 0/0'], 'Factoriza x² − 1 como (x − 1)(x + 1).', 'Para x distinto de 1, la expresión equivale a x + 1. Al aproximarnos a 1, se aproxima a 2 aunque la fracción original no esté definida en 1.'),
  'ecuaciones-diferenciales': lesson(
    'Una ecuación diferencial relaciona una función desconocida con su ritmo de cambio. Por ejemplo, y′ = ky describe crecimiento o disminución proporcional a la cantidad presente. Una condición inicial fija desde qué valor comienza el proceso.',
    'Distingue la ecuación, que describe el cambio, de la solución, que describe la cantidad. En y′ = ky, la familia y = Ceᵏˣ satisface la relación; una condición inicial permite determinar C. Para problemas sin solución simbólica sencilla se usan pasos numéricos. El tamaño del paso y la estabilidad del método condicionan la precisión: compara aproximaciones con pasos menores.',
    'Un resultado numérico no prueba que la solución exista en todo el intervalo. Cerca de singularidades o cambios bruscos, un paso demasiado grande puede producir resultados engañosos.',
    'Para y′ = 2y e y(0) = 3, ¿qué solución cumple ambas condiciones?', 'y = 3e²ˣ', ['y = 2e³ˣ','y = 3 + 2x'], 'La derivada debe ser el doble de la propia función.', 'La derivada de 3e²ˣ es 6e²ˣ = 2y, y al evaluar en cero obtenemos 3. Se cumplen la ecuación y la condición inicial.'),
  'graficador': lesson(
    'Una gráfica conecta entradas con salidas. Permite observar tendencias, cortes, simetrías y cambios de signo. Es una herramienta para formular preguntas y comprobar intuiciones; la forma que ves depende de la ventana y de la escala de los ejes.',
    'Identifica el dominio antes de dibujar. En un cociente, excluye los ceros del denominador; en raíces reales de índice par, exige un radicando no negativo. Después busca puntos de referencia: corte con el eje vertical, ceros y valores fáciles de evaluar. Una gráfica digital toma muestras finitas: entre muestras puede haber una discontinuidad que no debe unirse con una línea.',
    'No interpretes el borde de la ventana como el final del dominio. Una curva aparentemente recta puede cambiar de forma al acercarte, y una asíntota no es parte de la gráfica.',
    '¿Qué valor queda fuera del dominio de f(x) = 1/(x − 2)?', '2', ['0','−2'], 'El denominador no puede ser cero.', 'x − 2 = 0 cuando x = 2. La función no está definida allí y tiene una asíntota vertical.'),
  'sucesiones': lesson(
    'Una sucesión es una lista ordenada de términos que sigue una regla. Las progresiones aritméticas suman siempre la misma cantidad y las geométricas multiplican por una razón constante. Se usan para estudiar ahorro, crecimiento y patrones discretos.',
    'Compara primero términos consecutivos. Si la diferencia es constante d, el término n es a₁ + (n − 1)d. Si el cociente es constante r, es a₁rⁿ⁻¹, siempre que ese cociente pueda calcularse. Diferencia entre hallar un término y sumar varios: son preguntas distintas y usan fórmulas distintas. Fija además si el índice comienza en cero o en uno.',
    'El exponente n − 1 supone que el primer término se llama a₁. Una lista corta puede admitir muchas reglas: no afirmes que un patrón es único sin información adicional.',
    'En la progresión aritmética 3, 7, 11, …, ¿cuál es el quinto término?', '19', ['15','23'], 'La diferencia es 4; desde el primero al quinto hay cuatro saltos.', 'a₅ = 3 + (5 − 1) × 4 = 19. El cuarto término es 15; el quinto es 19.'),
  'trigonometria': lesson(
    'Seno, coseno y tangente relacionan ángulos y longitudes. En un triángulo rectángulo se interpretan como razones de lados; en la circunferencia unidad permiten describir rotaciones y fenómenos periódicos, incluso fuera de los ángulos agudos.',
    'Elige primero la unidad del ángulo. Una vuelta completa equivale a 360° o 2π radianes. En la circunferencia unidad, coseno es la coordenada horizontal y seno la vertical. La tangente es seno dividido entre coseno y no está definida cuando este último es cero. Si buscas un ángulo a partir de una razón, recuerda que las funciones inversas devuelven un valor principal, no todas las soluciones periódicas.',
    'Introducir 90 como radianes no equivale a introducir 90 grados. Verifica siempre el selector de unidades antes de interpretar el resultado.',
    '¿A cuántos radianes equivalen 180°?', 'π', ['2π','π/2'], '180° es media vuelta.', 'Una vuelta son 2π radianes; media vuelta son π. Para convertir grados, multiplica por π/180.'),
  'triangulos': lesson(
    'Resolver un triángulo consiste en relacionar sus lados, ángulos y área. Antes de calcular debes comprobar que los datos describen un triángulo posible. No cualquier conjunto de tres longitudes puede cerrarse para formar uno.',
    'Para tres lados positivos, la suma de los dos menores debe superar al mayor. Si conoces los tres lados, Herón usa el semiperímetro s = (a + b + c)/2 y el área √(s(s − a)(s − b)(s − c)). Pitágoras solo se aplica a triángulos rectángulos. En los demás, la ley de cosenos relaciona un ángulo con los tres lados.',
    'No confundas altura con lado inclinado. En base × altura / 2, la altura es perpendicular a la base elegida y puede caer fuera de un triángulo obtusángulo.',
    '¿Pueden 2, 3 y 6 ser los lados de un triángulo?', 'No', ['Sí, es rectángulo','Sí, es equilátero'], 'Compara la suma de los dos lados pequeños con el mayor.', '2 + 3 = 5, que es menor que 6. Los segmentos no pueden cerrar el triángulo.'),
  'geometria': lesson(
    'Perímetro, área y volumen responden a preguntas distintas: cuánto mide el borde, cuánta superficie se cubre y cuánto espacio se ocupa. Elegir la magnitud correcta es tan importante como recordar la fórmula.',
    'Identifica la figura y usa la misma unidad en todas sus medidas. Las áreas se expresan en unidades cuadradas y los volúmenes en unidades cúbicas. Al ampliar todas las longitudes por un factor k, el área se multiplica por k² y el volumen por k³. Esta relación permite revisar resultados antes de hacer cálculos detallados: duplicar el tamaño no duplica el área.',
    'En un círculo, el radio es la mitad del diámetro. Introducir el diámetro en πr² multiplica el área por cuatro. Conserva π hasta el final si buscas mayor precisión.',
    'Si duplicas el radio de un círculo, ¿por cuánto se multiplica su área?', '4', ['2','8'], 'El área depende del cuadrado del radio.', 'π(2r)² = 4πr². La circunferencia se duplica, pero el área se cuadruplica.'),
  'vectores': lesson(
    'Un vector representa magnitud y dirección: un desplazamiento, una velocidad o una fuerza. Sus componentes indican cuánto aporta en cada eje. Dos vectores con igual longitud pueden apuntar en direcciones completamente distintas.',
    'Suma vectores componente a componente. Su norma euclídea se obtiene con la raíz de la suma de los cuadrados. El producto escalar suma los productos de componentes correspondientes y relaciona las direcciones: para vectores no nulos, u·v = ‖u‖‖v‖cos θ. Un producto cero indica perpendicularidad. Para normalizar, divide por la norma, pero nunca intentes normalizar el vector cero.',
    'La norma de una suma no suele ser la suma de normas. Si dos fuerzas apuntan en sentidos opuestos, pueden cancelarse incluso siendo ambas grandes.',
    '¿Cuál es la norma del vector (3,4)?', '5', ['7','25'], 'Aplica el teorema de Pitágoras a sus componentes.', '√(3² + 4²) = √25 = 5. El número 25 es el cuadrado de la norma, no la norma.'),
  'geometria-analitica': lesson(
    'La geometría analítica traduce figuras a coordenadas y ecuaciones. Así puedes calcular distancias, puntos medios y rectas con álgebra. Una representación correcta empieza por distinguir las coordenadas horizontales de las verticales.',
    'Entre dos puntos, resta las coordenadas correspondientes. La distancia es √((x₂ − x₁)² + (y₂ − y₁)²). El punto medio promedia cada coordenada. La pendiente divide el cambio vertical por el horizontal, por lo que solo existe como número real cuando x₂ ≠ x₁. Una recta vertical se escribe x = constante; no necesita una pendiente infinita para estar bien definida.',
    'Dos puntos iguales no determinan una recta única. Y una pendiente negativa no significa una distancia negativa: dirección y longitud son conceptos diferentes.',
    '¿Cuál es el punto medio entre (0,2) y (4,6)?', '(2,4)', ['(4,8)','(2,2)'], 'Promedia las dos x y, por separado, las dos y.', 'La coordenada x es (0 + 4)/2 = 2 y la coordenada y es (2 + 6)/2 = 4.'),
  'conjuntos': lesson(
    'Un conjunto reúne elementos sin contar repeticiones ni imponer un orden. Las operaciones entre conjuntos permiten combinar criterios: personas que cumplen una condición, ambas condiciones o una pero no la otra.',
    'La unión A ∪ B incluye todo lo que pertenece al menos a uno de los conjuntos. La intersección A ∩ B conserva solo lo compartido. La diferencia A − B toma los elementos de A que no están en B y, por tanto, depende del orden. Para contar una unión finita, suma los tamaños y resta la intersección para no contar dos veces los elementos comunes.',
    'Un elemento repetido no aumenta el tamaño de un conjunto. El complemento necesita un conjunto universo definido: no tiene sentido decir «todo lo demás» sin especificar respecto a qué.',
    'Si A = {1,2,3} y B = {3,4}, ¿cuál es A ∩ B?', '{3}', ['{1,2,3,4}','{1,2}'], 'Busca los elementos que están en ambos conjuntos.', 'Solo 3 aparece en A y en B. La unión sería {1,2,3,4} y la diferencia A − B sería {1,2}.'),
  'combinatoria': lesson(
    'Contar posibilidades sin enumerarlas requiere aclarar dos decisiones: si importa el orden y si se permite repetir. Un podio y un equipo de tres personas no se cuentan igual, aunque se elijan del mismo grupo.',
    'Si eliges k elementos distintos entre n y el orden importa, usa n!/(n − k)!. Si solo importa el grupo, divide además entre k!: cada grupo había sido contado una vez por cada orden interno. Si hay repetición y cada posición tiene n opciones independientes, aparecen nᵏ secuencias. Escribe primero qué representa un resultado concreto antes de escoger una fórmula.',
    'No uses combinaciones solo porque el enunciado diga «elegir». Elegir presidente y secretario asigna papeles distintos: intercambiar las personas cambia el resultado.',
    '¿Cuántos equipos de 2 personas puedes formar con 5, sin importar el orden?', '10', ['20','25'], 'Cuenta pares ordenados y divide entre los dos órdenes de cada pareja.', 'Hay 5 × 4 = 20 pares ordenados. Cada equipo aparece dos veces, por lo que son 20/2 = 10 equipos.'),
  'teoria-numeros': lesson(
    'El máximo común divisor permite repartir cantidades en grupos iguales del mayor tamaño posible. El mínimo común múltiplo ayuda a encontrar cuándo coinciden ciclos. Ambos se construyen a partir de divisibilidad entre enteros.',
    'El algoritmo de Euclides reemplaza un par por el divisor y el resto hasta obtener resto cero; el último divisor no nulo es el MCD. Para enteros positivos, MCD(a,b) × MCM(a,b) = ab. La factorización prima ofrece otra mirada: el MCD toma los factores compartidos con exponentes mínimos; el MCM toma todos con exponentes máximos.',
    'No confundas divisor con múltiplo. El MCD no supera al menor de dos enteros positivos; el MCM no es menor que el mayor. Estas cotas detectan muchos errores.',
    '¿Cuál es el MCD de 18 y 24?', '6', ['3','72'], 'Busca el mayor entero que divide a ambos sin resto.', '18 = 3 × 6 y 24 = 4 × 6. Ningún divisor común mayor existe; 72 es su MCM.'),
  'probabilidad': lesson(
    'La distribución binomial cuenta éxitos en un número fijo de ensayos. Es adecuada cuando cada ensayo tiene dos resultados, la probabilidad de éxito se mantiene y los ensayos son independientes. Sin esas condiciones, la fórmula puede dar una respuesta numérica que no describa el problema.',
    'Para exactamente k éxitos en n ensayos, multiplica C(n,k), pᵏ y (1 − p)ⁿ⁻ᵏ. La combinación cuenta en qué posiciones ocurren los éxitos. Distingue «exactamente», «como máximo» y «al menos»: las dos últimas preguntas requieren sumar casos o usar el complemento. La media np es un promedio de muchas repeticiones, no una predicción garantizada para una sola.',
    'Una probabilidad debe estar entre cero y uno. Si introduces un porcentaje, conviértelo a decimal: 30 % corresponde a 0,3, no a 30.',
    'En dos lanzamientos independientes de una moneda equilibrada, ¿cuál es la probabilidad de exactamente una cara?', '1/2', ['1/4','1'], 'Enumera CC, CX, XC y XX.', 'Dos de los cuatro resultados equiprobables tienen una sola cara: CX y XC. La probabilidad es 2/4 = 1/2.'),
  'estadistica': lesson(
    'Resumir datos exige mirar tanto el centro como la dispersión. La media reparte el total por igual; la mediana señala el centro de los datos ordenados. Ninguna cifra aislada describe por completo una distribución.',
    'Ordena los datos para hallar la mediana y revisar posibles valores extremos. La varianza promedia desviaciones cuadradas respecto a la media; la desviación típica devuelve la medida a las unidades originales. Distingue población de muestra: para la varianza muestral habitual se divide entre n − 1 y se necesitan al menos dos observaciones. Explica qué representan los datos antes de interpretar su resumen.',
    'Un dato extremo puede cambiar mucho la media y poco la mediana. No elimines observaciones solo porque resulten incómodas: primero investiga si son errores o casos reales.',
    '¿Cuál es la mediana de 1, 2 y 100?', '2', ['34,33','100'], 'Con tres datos ordenados, la mediana es el del centro.', 'El valor central es 2. La media es 103/3 ≈ 34,33 y resulta mucho más sensible al valor 100.'),
  'regresion-lineal': lesson(
    'Una regresión lineal busca una recta que resuma la relación entre dos variables. La pendiente expresa el cambio estimado de y por cada unidad adicional de x. Es un modelo de tendencia y no una prueba de que x cause los cambios de y.',
    'Observa primero el diagrama de dispersión. El ajuste por mínimos cuadrados minimiza la suma de residuos al cuadrado, donde cada residuo es el valor observado menos el predicho. Revisa los residuos: una forma curva puede indicar que una recta no describe bien la relación. Usa el modelo preferentemente dentro del intervalo observado y recuerda que una predicción individual tiene incertidumbre.',
    'Una correlación alta no demuestra causalidad. Tampoco garantiza buenas predicciones fuera de los datos. Si todas las x son iguales, no se puede estimar una pendiente mediante esta regresión.',
    'Si la recta ajustada es y = 2x + 1, ¿qué predice para x = 3?', '7', ['6','9'], 'Sustituye x por 3 y respeta el orden de operaciones.', '2 × 3 + 1 = 7. Es el valor que predice el modelo, no una garantía de que una observación real sea exactamente 7.'),
};
