/* Un petit SQL Server, pour les jeux : il lit le T-SQL des leçons, et répond comme le vrai — mêmes lignes, mêmes refus, mêmes
   messages. Les nombres exacts, les jointures et les fenêtres viennent de mysql.js ; ici, ce qui change : la langue, les types,
   les contraintes, les déclencheurs. Ce qu'il ne connaît pas, il le dit, et n'invente rien. Sur GitHub, _outils/jeu/banc-sqlserver.js
   rejoue chaque ordre des jeux sur le vrai SQL Server, et compare.
   1. les refus — 2. les types — 3. lire un lot — 4. les fonctions — 5. calculer — 6. interroger — 7. les tables — 8. écrire — 9. programmer — 10. le client */
(function (ici, faire) { if (typeof module === "object" && module.exports) module.exports = faire(require("./mysql.js").faire); else ici.SqlServer = faire(MySQL.faire); })(this, function (coeur) {
  "use strict";
  const mots = s => new Set(s.trim().split(/\s+/));
  const RESERVES = mots(`ADD ALL ALTER AND ANY AS ASC AUTHORIZATION BACKUP BEGIN BETWEEN BREAK BROWSE BULK BY CASCADE CASE CHECK CHECKPOINT CLOSE CLUSTERED COALESCE COLLATE COLUMN COMMIT COMPUTE CONSTRAINT
    CONTAINS CONTINUE CONVERT CREATE CROSS CURRENT CURRENT_DATE CURRENT_TIME CURRENT_TIMESTAMP CURRENT_USER CURSOR DATABASE DBCC DEALLOCATE DECLARE DEFAULT DELETE DENY DESC DISK DISTINCT DISTRIBUTED DOUBLE DROP
    DUMP ELSE END ERRLVL ESCAPE EXCEPT EXEC EXECUTE EXISTS EXIT EXTERNAL FETCH FILE FILLFACTOR FOR FOREIGN FREETEXT FROM FULL FUNCTION GOTO GRANT GROUP HAVING HOLDLOCK IDENTITY IDENTITY_INSERT IDENTITYCOL IF IN
    INDEX INNER INSERT INTERSECT INTO IS JOIN KEY KILL LEFT LIKE LINENO LOAD MERGE NATIONAL NOCHECK NONCLUSTERED NOT NULL NULLIF OF OFF OFFSETS ON OPEN OPTION OR ORDER OUTER OVER PERCENT PIVOT PLAN PRECISION PRIMARY
    PRINT PROC PROCEDURE PUBLIC RAISERROR READ RECONFIGURE REFERENCES REPLICATION RESTORE RESTRICT RETURN REVERT REVOKE RIGHT ROLLBACK ROWCOUNT ROWGUIDCOL RULE SAVE SCHEMA SELECT SESSION_USER SET SETUSER SHUTDOWN SOME
    STATISTICS SYSTEM_USER TABLE TABLESAMPLE TEXTSIZE THEN TO TOP TRAN TRANSACTION TRIGGER TRUNCATE TRY_CONVERT UNION UNIQUE UNPIVOT UPDATE UPDATETEXT USE USER VALUES VARYING VIEW WAITFOR WHEN WHERE WHILE WITH WRITETEXT`);

  /* ---------- 1. les refus : [gravité, état, la phrase, ce qu'ils arrêtent] ----------
     « avant » : le lot ne démarre même pas ; « lot » : il s'arrête là, et tout s'annule ; « fin » : il s'arrête là ; rien : cet ordre seulement. */
  const ABSENT = "Cannot find the object \"%s\" because it does not exist or you do not have permissions.", PRESENT = "may not appear in the WHERE clause unless it is in a subquery contained in a HAVING clause or a select list, and the column being aggregated is an outer reference.";
  const NI = "because it is not contained in either an aggregate function or the GROUP BY clause.", AUTANT = "The number of values in the VALUES clause must match the number of columns specified in the INSERT statement.";
  const PHRASES = {
    102: [15, 1, "Incorrect syntax near '%s'.", "avant"], 105: [15, 1, "Unclosed quotation mark after the character string '%s'.", "avant"], 107: [15, 1, "The column prefix '%s' does not match with a table name or alias name used in the query.", "avant"],
    108: [16, 1, "The ORDER BY position number %s is out of range of the number of items in the select list.", "avant"], 109: [15, 1, "There are more columns in the INSERT statement than values specified in the VALUES clause. " + AUTANT, "avant"],
    110: [15, 1, "There are fewer columns in the INSERT statement than values specified in the VALUES clause. " + AUTANT, "avant"], 111: [15, 1, "'%s' must be the first statement in a query batch.", "avant"],
    116: [16, 1, "Only one expression can be specified in the select list when the subquery is not introduced with EXISTS.", "avant"], 119: [15, 1, "Must pass parameter number %s and subsequent parameters as '@name = value'. After the form '@name = value' has been used, all subsequent parameters must be passed in the form '@name = value'.", "avant"], 120: [15, 1, "The select list for the INSERT statement contains fewer items than the insert list. The number of SELECT values must match the number of INSERT columns.", "avant"],
    121: [15, 1, "The select list for the INSERT statement contains more items than the insert list. The number of SELECT values must match the number of INSERT columns.", "avant"],
    128: [15, 1, "The name \"%s\" is not permitted in this context. Valid expressions are constants, constant expressions, and (in some contexts) variables. Column names are not permitted.", "avant"],
    134: [15, 1, "The variable name '%s' has already been declared. Variable names must be unique within a query batch or stored procedure.", "avant"], 137: [15, 2, "Must declare the scalar variable \"%s\".", "avant"],
    141: [15, 1, "A SELECT statement that assigns a value to a variable must not be combined with data-retrieval operations.", "avant"], 144: [15, 1, "Cannot use an aggregate or a subquery in an expression used for the group by list of a GROUP BY clause.", "avant"],
    145: [15, 1, "ORDER BY items must appear in the select list if SELECT DISTINCT is specified.", "avant"], 147: [15, 1, "An aggregate " + PRESENT, "avant"], 157: [15, 1, "An aggregate may not appear in the set list of an UPDATE statement.", "avant"], 153: [15, 2, "Invalid usage of the option %s in the %s statement.", "avant"], 155: [15, 1, "'%s' is not a recognized %s option.", "avant"], 156: [15, 1, "Incorrect syntax near the keyword '%s'.", "avant"],
    164: [15, 1, "Each GROUP BY expression must contain at least one column that is not an outer reference.", "avant"], 174: [15, 1, "The %s function requires %s argument(s).", "avant"], 189: [15, 1, "The %s function requires %s to %s arguments.", "avant"],
    179: [15, 1, "Cannot use the OUTPUT option when passing a constant to a stored procedure.", "avant"], 178: [15, 1, "A RETURN statement with a return value cannot be used in this context.", "avant"], 195: [15, 10, "'%s' is not a recognized built-in function name.", "avant"], 201: [16, 4, "Procedure or function '%s' expects parameter '%s', which was not supplied."], 205: [16, 1, "All queries combined using a UNION, INTERSECT or EXCEPT operator must have an equal number of expressions in their target lists.", "avant"],
    206: [16, 2, "Operand type clash: %s is incompatible with %s", "avant"], 207: [16, 1, "Invalid column name '%s'.", "avant"], 208: [16, 1, "Invalid object name '%s'.", "avant"], 209: [16, 1, "Ambiguous column name '%s'.", "avant"],
    213: [16, 1, "Column name or number of supplied values does not match table definition.", "avant"], 216: [16, 1, "Parameters were not supplied for the function '%s'.", "avant"], 217: [16, 1, "Maximum stored procedure, function, trigger, or view nesting level exceeded (limit 32).", "lot"], 220: [16, 2, "Arithmetic overflow error for data type %s, value = %s."],
    241: [16, 1, "Conversion failed when converting date and/or time from character string.", "lot"], 242: [16, 3, "The conversion of a %s data type to a %s data type resulted in an out-of-range value.", "lot"], 243: [16, 1, "Type %s is not a defined system type.", "avant"],
    245: [16, 1, "Conversion failed when converting the %s value '%s' to data type %s.", "lot"], 263: [16, 1, "Must specify table to select from.", "avant"],
    264: [16, 1, "The column name '%s' is specified more than once in the SET clause or column list of an INSERT. A column cannot be assigned more than one value in the same clause. Modify the clause to make sure that a column is updated only once. If this statement updates or inserts columns into a view, column aliasing can conceal the duplication in your code.", "avant"],
    266: [16, 2, "Transaction count after EXECUTE indicates a mismatching number of BEGIN and COMMIT statements. Previous count = %s, current count = %s."],
    313: [16, 3, "An insufficient number of arguments were supplied for the procedure or function %s.", "avant"], 319: [15, 1, "Incorrect syntax near the keyword 'with'. If this statement is a common table expression, an xmlnamespaces clause or a change tracking context clause, the previous statement must be terminated with a semicolon.", "avant"],
    334: [16, 1, "The target table '%s' of the DML statement cannot have any enabled triggers if the statement contains an OUTPUT clause without INTO clause.", "avant"], 444: [16, 3, "Select statements included within a function cannot return data to a client.", "avant"], 443: [16, 15, "Invalid use of a side-effecting operator '%s' within a function.", "avant"], 455: [16, 2, "The last statement included within a function must be a return statement.", "avant"],
    512: [16, 1, "Subquery returned more than 1 value. This is not permitted when the subquery follows =, !=, <, <= , >, >= or when the subquery is used as an expression."], 515: [16, 2, "Cannot insert the value NULL into column '%s', table '%s'; column does not allow nulls. %s fails."],
    530: [16, 1, "The statement terminated. The maximum recursion %s has been exhausted before statement completion."], 544: [16, 1, "Cannot insert explicit value for identity column in table '%s' when IDENTITY_INSERT is set to OFF."],
    547: [16, 0, "The %s statement conflicted with the %s constraint \"%s\". The conflict occurred in database \"%s\", table \"%s\"%s."], 911: [16, 1, "Database '%s' does not exist. Make sure that the name is entered correctly.", "fin"],
    1088: [16, 12, ABSENT, "fin"], 1013: [16, 1, "The objects \"%s\" and \"%s\" in the FROM clause have the same exposed names. Use correlation names to distinguish them.", "avant"], 1023: [15, 1, "Invalid parameter %s specified for %s.", "avant"], 1033: [15, 1, "The ORDER BY clause is invalid in views, inline functions, derived tables, subqueries, and common table expressions, unless TOP, OFFSET or FOR XML is also specified.", "avant"],
    1046: [15, 1, "Subqueries are not allowed in this context. Only scalar expressions are allowed.", "avant"], 1062: [15, 1, "The TOP N WITH TIES clause is not allowed without a corresponding ORDER BY clause.", "avant"],
    1505: [16, 1, "The CREATE UNIQUE INDEX statement terminated because a duplicate key was found for the object name '%s' and the index name '%s'. The duplicate key value is (%s).", "fin"], 1750: [16, 1, "Could not create constraint or index. See previous errors."],
    1767: [16, 0, "Foreign key '%s' references invalid table '%s'."], 1769: [16, 1, "Foreign key '%s' references invalid column '%s' in referencing table '%s'."], 1770: [16, 0, "Foreign key '%s' references invalid column '%s' in referenced table '%s'."],
    1773: [16, 0, "Foreign key '%s' has implicit reference to object '%s' which does not have a primary key defined on it."], 1779: [16, 0, "Table '%s' already has a primary key defined on it."], 1776: [16, 0, "There are no primary or candidate keys in the referenced table '%s' that match the referencing column list in the foreign key '%s'."], 1778: [16, 0, "Column '%s' is not the same data type as referencing column '%s' in foreign key '%s'."],
    1785: [16, 0, "Introducing FOREIGN KEY constraint '%s' on table '%s' may cause cycles or multiple cascade paths. Specify ON DELETE NO ACTION or ON UPDATE NO ACTION, or modify other FOREIGN KEY constraints."], 1801: [16, 3, "Database '%s' already exists. Choose a different database name."],
    1902: [16, 3, "Cannot create more than one clustered index on table '%s'. Drop the existing clustered index '%s' before creating another.", "fin"], 1911: [16, 1, "Column name '%s' does not exist in the target table, index or view.", "fin"], 1913: [16, 1, "The operation failed because an index or statistics with name '%s' already exists on table '%s'.", "fin"],
    2601: [14, 1, "Cannot insert duplicate key row in object '%s' with unique index '%s'. The duplicate key value is (%s)."], 2627: [14, 1, "Violation of %s constraint '%s'. Cannot insert duplicate key in object '%s'. The duplicate key value is (%s)."],
    2628: [16, 1, "String or binary data would be truncated in table '%s', column '%s'. Truncated value: '%s'."], 2705: [16, 3, "Column names in each table must be unique. Column name '%s' in table '%s' is specified more than once."], 2714: [16, 6, "There is already an object named '%s' in the database.", "fin"],
    2715: [16, 6, "Column, parameter, or variable #%s: Cannot find data type %s.", "avant"], 2744: [16, 2, "Multiple identity columns specified for table '%s'. Only one identity column per table is allowed."], 2812: [16, 62, "Could not find stored procedure '%s'."],
    3609: [16, 1, "The transaction ended in the trigger. The batch has been aborted.", "lot"], 3701: [11, 5, "Cannot drop the %s '%s', because it does not exist or you do not have permission."], 3705: [16, 1, "Cannot use DROP %s with '%s' because '%s' is a %s. Use DROP %s."], 3726: [16, 1, "Could not drop object '%s' because it is referenced by a FOREIGN KEY constraint."],
    3728: [16, 1, "'%s' is not a constraint."], 8197: [16, 4, "The object '%s' does not exist or is invalid for this operation.", "avant"], 3727: [16, 0, "Could not drop constraint. See previous errors."], 3902: [16, 1, "The COMMIT TRANSACTION request has no corresponding BEGIN TRANSACTION."], 3903: [16, 1, "The ROLLBACK TRANSACTION request has no corresponding BEGIN TRANSACTION."],
    3930: [16, 1, "The current transaction cannot be committed and cannot support operations that write to the log file. Roll back the transaction.", "lot"], 3998: [16, 1, "Uncommittable transaction is detected at the end of the batch. The transaction is rolled back.", "lot"],
    4104: [16, 1, "The multi-part identifier \"%s\" could not be bound.", "avant"], 4108: [15, 1, "Windowed functions can only appear in the SELECT or ORDER BY clauses.", "avant"], 4112: [15, 1, "The function '%s' must have an OVER clause with ORDER BY.", "avant"],
    4121: [16, 1, "Cannot find either column \"%s\" or the user-defined function or aggregate \"%s\", or the name is ambiguous.", "avant"], 4145: [15, 1, "An expression of non-boolean type specified in a context where a condition is expected, near '%s'.", "avant"],
    4506: [16, 1, "Column names in each view or function must be unique. Column name '%s' in view or function '%s' is specified more than once.", "avant"], 4511: [16, 1, "Create View or Function failed because no column name was specified for column %s.", "avant"], 4712: [16, 1, "Cannot truncate table '%s' because it is being referenced by a FOREIGN KEY constraint.", "fin"],
    4701: [16, 1, ABSENT, "fin"], 4901: [16, 1, "ALTER TABLE only allows columns to be added that can contain nulls, or have a DEFAULT definition specified, or the column being added is an identity or timestamp column, or alternatively if none of the previous conditions are satisfied the table must be empty to allow addition of this column. Column '%s' cannot be added to non-empty table '%s' because it does not satisfy these conditions."],
    4902: [16, 1, ABSENT], 4922: [16, 9, "ALTER TABLE %s COLUMN %s failed because one or more objects access this column."], 4924: [16, 1, "ALTER TABLE %s COLUMN failed because column '%s' does not exist in table '%s'."],
    5362: [15, 5, "Window '%s' is undefined.", "avant"], 5074: [16, 1, "The %s '%s' is dependent on column '%s'."], 8101: [16, 1, "An explicit value for the identity column in table '%s' can only be specified when a column list is used and IDENTITY_INSERT is ON."], 8102: [16, 1, "Cannot update identity column '%s'.", "avant"],
    8110: [16, 0, "Cannot add multiple PRIMARY KEY constraints to table '%s'."], 8111: [16, 1, "Cannot define PRIMARY KEY constraint on nullable column in table '%s'."], 8114: [16, 5, "Error converting data type %s to %s.", "lot"], 8115: [16, 2, "Arithmetic overflow error converting %s to data type %s."],
    8117: [16, 1, "Operand data type %s is invalid for %s operator.", "avant"], 8120: [16, 1, "Column '%s' is invalid in the select list " + NI, "avant"], 8121: [16, 1, "Column '%s' is invalid in the HAVING clause " + NI, "avant"], 8127: [16, 1, "Column \"%s\" is invalid in the ORDER BY clause " + NI, "avant"],
    8134: [16, 1, "Divide by zero error encountered."], 8144: [16, 2, "Procedure or function %s has too many arguments specified."], 8145: [16, 1, "%s is not a parameter for procedure %s."], 8146: [16, 2, "Procedure %s has no parameters and arguments were supplied."],
    8155: [16, 2, "No column name was specified for column %s of '%s'.", "avant"], 8156: [16, 1, "The column '%s' was specified multiple times for '%s'.", "avant"], 8162: [16, 2, "The formal parameter \"%s\" was not declared as an OUTPUT parameter, but the actual parameter passed in requested output."],
    8672: [16, 1, "The MERGE statement attempted to UPDATE or DELETE the same row more than once. This happens when a target row matches more than one source row. A MERGE statement cannot UPDATE/DELETE the same row of the target table multiple times. Refine the ON clause to ensure a target row matches at most one source row, or use the GROUP BY clause to group the source rows."],
    10710: [15, 1, "An action of type '%s' is not allowed in the '%s' clause of a MERGE statement.", "avant"], 10711: [15, 1, "An action of type '%s' is not allowed in the '%s' clause of a MERGE statement.", "avant"], 10704: [15, 1, "To rethrow an error, a THROW statement must be used inside a CATCH block. Insert the THROW statement inside a CATCH block, or add error parameters to the THROW statement.", "avant"], 10709: [16, 1, "The number of columns for each row in a table value constructor must be the same.", "avant"],
    10713: [15, 1, "A MERGE statement must be terminated by a semi-colon (;).", "avant"], 10741: [15, 2, "A TOP can not be used in the same query or sub-query as a OFFSET.", "avant"], 10753: [15, 3, "The function '%s' must have an OVER clause.", "avant"],
    35100: [16, 10, "Error number %s in the THROW statement is outside the valid range. Specify an error number in the valid range of 50000 to 2147483647.", "fin"]
  };
  const refus = (n, ...a) => { const [g, e, phrase, arret = ""] = PHRASES[n], x = new Refus(phrase.replace(/%s/g, () => a.shift())); throw Object.assign(x, { n: parseInt(n), g, e, arret }); };
  /* Le cœur commun parle par les numéros de MySQL : les voici dans ceux de SQL Server. */
  PHRASES["195t"] = [15, 1, "'%s' is not a recognized trigger.", "avant"]; PHRASES["155c"] = [15, 2, "'%s' is not a recognized CURSOR option.", "avant"];
  const DU_COEUR = {
    1049: n => refus(911, n), 1052: n => refus(209, n), 1054: n => refus(n.includes(".") ? 4104 : 207, n), 1060: n => refus(8156, n, ""), 1064: () => refus(102, ""), 1066: n => refus(1013, n, n), 1111: () => refus(147), 1241: () => refus(116), 1242: () => refus(512),
    3593: () => refus(4108), 3636: () => refus(530, 100)
  };
  const ORDRE = new Intl.Collator("en", { sensitivity: "accent" }), sansFin = s => s.replace(/ +$/, "");      // ni les majuscules ni les espaces de la fin ne comptent ; les accents, si
  const { Base, atelier } = coeur({
    nom: "SQL Server", reserves: RESERVES, agregats: mots("COUNT SUM AVG MIN MAX STRING_AGG"), plat: s => sansFin(s).toLowerCase(), alphabet: { compare: (a, b) => ORDRE.compare(sansFin(a), sansFin(b)) },
    refus: (code, a) => DU_COEUR[code] ? DU_COEUR[code](...a) : refus(102, "")
  });
  const { Refus, inconnu, Dec, exact, un, zero, bool, vrai, bas, comparer, cles, uniques, op, lit, FENETRES, AGREGATS, Lecteur, chercher, enfants, agrege, vide } = atelier;
  const avec = (plus, f) => { try { return f(); } catch (x) { if (x instanceof Refus) for (const k in plus) if (x[k] === undefined || k === "e") x[k] = plus[k]; throw x; } };      // ce que l'on sait de plus sur un refus : sa ligne, sa procédure, son état
  const aLaLigne = (ligne, f) => avec({ ligne }, f);

  /* ---------- 2. les types ---------- */
  const ENTIERS = { tinyint: [0n, 255n, 3], smallint: [-32768n, 32767n, 5], int: [-(2n ** 31n), 2n ** 31n - 1n, 10], bigint: [-(2n ** 63n), 2n ** 63n - 1n, 19] };
  const entier = nom => ({ k: "int", nom }), INT = entier("int"), GRAND = entier("bigint"), DBL = { k: "dbl", nom: "float" }, RIEN = { k: "rien", nom: "NULL" }, DATE = { k: "date", nom: "date" };
  const dec = (p, s) => ({ k: "dec", nom: "numeric", p, s }), txt = (n, u) => ({ k: "txt", nom: u ? "nvarchar" : "varchar", n, u: !!u }), moment = (nom, s) => ({ k: "moment", nom, s }), DATETIME = moment("datetime", 3), DATETIME2 = moment("datetime2", 7);
  const RANG = { rien: 0, txt: 1, bit: 2, int: 3, dec: 4, dbl: 5, date: 6, moment: 7 }, nb = n => new Dec(n), TEXTE = txt(4000, true);
  const enDec = (t, autre) => t.k === "dec" ? t : t.k === "int" ? dec(t.p || ENTIERS[t.nom][2], 0) : t.k === "bit" ? dec(1, 0) : autre && autre.k === "dec" ? autre : dec(38, 0);
  /* Au-delà de 38 chiffres, SQL Server rabote après la virgule. */
  const rabote = (p, s) => p <= 38 ? dec(p, s) : dec(38, p - s < 32 ? Math.min(s, 38 - (p - s)) : Math.min(s, 6));
  /* Deux valeurs dans la même colonne : le type qui les accueille toutes les deux. */
  function commun(a, b) {
    if (RANG[a.k] < RANG[b.k]) [a, b] = [b, a];
    if (a.k !== b.k) { if (a.k === "dec" && RANG[b.k] > 1) b = enDec(b); else return a; }
    if (a.k === "txt") return txt(Math.max(a.n, b.n), a.u || b.u);
    if (a.k === "int") return entier(Object.keys(ENTIERS)[Math.max(...[a, b].map(t => Object.keys(ENTIERS).indexOf(t.nom)))]);
    if (a.k === "dec") { const s = Math.max(a.s, b.s); return dec(Math.min(38, Math.max(a.p - a.s, b.p - b.s) + s), s); }
    return a.k === "moment" && b.nom === "datetime2" ? b : a;
  }
  /* « N'…' » garde tous les alphabets ; sans le N, ce qui n'est pas dans l'alphabet de l'Europe de l'Ouest devient « ? », ou une lettre qui lui ressemble. */
  const VOISINES = Object.fromEntries("ΓGΘTΣSΦFΩOαaβßδdεeμµπpσsτtφfłlŁLđdĐDħhĦHıiŧtŦT".match(/../g).map(p => [...p]));
  const latin = s => s.replace(/[^\u0000-\u007f\u00a0-\u00ff€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, c => VOISINES[c] || (/[\u0100-\u017f]/.test(c) && /^[a-z]/i.test(c.normalize("NFD")) ? c.normalize("NFD")[0] : "?"));
  const MOIS = "January February March April May June July August September October November December".split(" "), JOURS = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" ");
  const lire = s => {                                              // un texte, en millisecondes ; ou null
    const m = /^\s*(\d{4})-?(\d\d?)-?(\d\d?)(?:[ T](\d\d?):(\d\d)(?::(\d\d)(?:\.(\d{1,7}))?)?)?\s*$/.exec(s), us = !m && /^\s*(\d\d?)[/.-](\d\d?)[/.-](\d{4})()()()()\s*$/.exec(s); if (!m && !us) return null;
    const [, a, mo, j, h, mi, se, fr] = m || [0, us[3], us[1], us[2]], t = Date.UTC(a, mo - 1, j, h || 0, mi || 0, se || 0, fr ? +("0." + fr) * 1000 : 0), d = new Date(t);
    return d.getUTCMonth() === mo - 1 && d.getUTCDate() === +j && (h || 0) < 24 && (mi || 0) < 60 && (se || 0) < 60 ? t : NaN;
  };
  const poser = (ms, t) => { const s = new Date(ms).toISOString(); return t.k === "date" ? s.slice(0, 10) : s.slice(0, 19).replace("T", " ") + (t.s ? "." + s.slice(20, 23).padEnd(t.s, "0").slice(0, t.s) : ""); };
  function enTexte(v, t) {
    if (typeof v === "string" && t.nom === "datetime") { const d = new Date(lire(v)), h = d.getUTCHours(); return MOIS[d.getUTCMonth()].slice(0, 3) + " " + String(d.getUTCDate()).padStart(2) + " " + d.getUTCFullYear() + " " + String(h % 12 || 12).padStart(2) + ":" + String(d.getUTCMinutes()).padStart(2, "0") + (h < 12 ? "AM" : "PM"); }
    return typeof v === "number" ? String(+v.toPrecision(6)) : String(v);
  }
  /* Une valeur, d'un type dans un autre. « doux » : CAST coupe un texte trop long ; une colonne, elle, le refuse avant d'arriver ici. */
  function convertir(v, de, vers) {
    if (v === null || vers.k === "rien" || (de === vers && vers.k !== "txt")) return v;
    const date = /date|moment/;
    switch (vers.k) {
      case "txt": { let t = enTexte(v, de); if (!vers.u) t = latin(t); if (t.length > vers.n && de.k !== "txt" && !date.test(de.k)) refus(8115, de.k === "int" ? "expression" : de.nom, vers.nom); t = t.slice(0, vers.n); return vers.fixe ? t.padEnd(vers.n) : t; }
      case "bit": if (de.k === "txt") { const s = bas(v.trim()); return s === "true" ? un : s === "false" ? zero : /^[-+]?\d+$/.test(s) ? bool(+s) : refus(245, de.nom, v, "bit"); } return bool(+v);
      case "int": {
        if (date.test(de.k)) refus(206, de.nom, vers.nom);
        const s = de.k === "txt" && v.trim(); if (s && !/^[-+]?\d+$/.test(s)) refus(245, de.nom, v, vers.nom);
        const n = de.k === "txt" ? BigInt(s.replace("+", "") || 0) : v instanceof Dec ? v.v / 10n ** BigInt(v.s) : BigInt(Math.trunc(v)), [min, max] = ENTIERS[vers.nom];
        if (n < min || n > max) /^(tiny|small)int$/.test(vers.nom) ? avec({ e: vers.nom === "tinyint" ? 2 : 1 }, () => refus(220, vers.nom, n)) : refus(8115, de.k === "int" ? "expression" : de.nom, vers.nom);
        return new Dec(n);
      }
      case "dec": {
        if (date.test(de.k)) refus(206, de.nom, vers.nom);
        const x = de.k === "txt" ? exact(v) || refus(8114, de.nom, "numeric") : v instanceof Dec ? v : exact(v.toFixed(12)), r = x.a(vers.s), max = 10n ** BigInt(vers.p);
        if (r.v >= max || r.v <= -max) avec({ e: de.k === "dec" ? 8 : 2 }, () => refus(8115, de.k === "txt" || de.k === "int" ? de.nom : "numeric", "numeric"));
        return r;
      }
      case "dbl": if (date.test(de.k)) refus(206, de.nom, "float"); return de.k === "txt" && !/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(v) ? refus(8114, de.nom, "float") : +v;
      case "date": case "moment": {
        if (de.k === "txt") { const t = lire(v); return t === null || (isNaN(t) && vers.nom !== "datetime") ? refus(241) : isNaN(t) ? refus(242, de.nom, vers.nom) : poser(t, vers); }
        if (date.test(de.k)) return poser(lire(v), vers);
        return vers.nom === "datetime" ? poser(Date.UTC(1900, 0, 1) + v * 864e5, vers) : refus(206, de.nom, vers.nom);
      }
    }
  }

  /* ---------- 3. lire un lot ---------- */
  const JETON = /(\s+|--[^\n]*|\/\*[\s\S]*?\*\/)|(N?'(?:[^']|'')*')|\[((?:[^\]]|\]\])+)\]|"((?:[^"]|"")+)"|((?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)|(@@?[\p{L}\d_@$#]+)|([\p{L}_#$][\p{L}\d_@$#]*)|(<>|!=|<=|>=|\+=|-=|\*=|\/=|[^\s])/iuy;
  const APPELS = mots("LEFT RIGHT CONVERT TRY_CONVERT COALESCE NULLIF"), SEULS = { VIEW: "CREATE VIEW", PROCEDURE: "CREATE/ALTER PROCEDURE", FUNCTION: "CREATE FUNCTION", TRIGGER: "CREATE TRIGGER" };
  const UNITES = {}; for (const u of ["year yy yyyy", "quarter qq q", "month mm m", "dayofyear dy y", "day dd d", "week wk ww", "weekday dw w", "hour hh", "minute mi n", "second ss s"]) for (const x of u.split(" ")) UNITES[x.toUpperCase()] = u.split(" ")[0];
  class LecteurT extends Lecteur {
    jetons(texte) {
      JETON.lastIndex = 0; let ligne = 1;
      for (let m; m = JETON.exec(texte);) {
        const brut = m[0], j = { brut, v: brut, d: m.index, f: JETON.lastIndex, ligne, u: null }; ligne += brut.split("\n").length - 1; if (m[1] !== undefined) continue;
        if (brut === "'") aLaLigne(ligne, () => refus(105, texte.slice(m.index + 1)));
        if (m[2]) Object.assign(j, { k: "txt", v: brut.slice(brut.indexOf("'") + 1, -1).replace(/''/g, "'"), n: brut[0] !== "'" });
        else if (m[3] || m[4]) Object.assign(j, { k: "nom", v: m[3] ? m[3].replace(/\]\]/g, "]") : m[4].replace(/""/g, '"') });
        else Object.assign(j, { k: m[5] ? "num" : m[6] ? "var" : m[7] ? "mot" : "op", u: m[7] || m[8] ? brut.toUpperCase() : null });
        this.J.push(j);
      }
      this.J.push({ k: "fin", v: "", brut: "", u: null, d: texte.length, f: texte.length, ligne });
    }
    faute(j = this.j) {                                            // à la fin du lot, SQL Server montre le dernier mot
      const fin = j.k === "fin"; if (fin) j = this.J[this.J.length - 2] || j;
      aLaLigne(j.ligne, () => !fin && j.k === "mot" && RESERVES.has(j.u) && !(j.u === "BEGIN" && /^(TRY|CATCH)$/.test(this.J[this.J.indexOf(j) + 1].u)) ? refus(156, j.brut) : refus(102, /txt|nom/.test(j.k) ? j.v : j.brut));
    }
    libre(j = this.j) { return j.k === "nom" || (j.k === "mot" && !RESERVES.has(j.u)); }
    variable() { const j = this.j; if (j.k !== "var") this.faute(); this.i++; return { t: "var", n: bas(j.v), dit: j.v, l: j.ligne }; }
    noms() { return this.entre(() => this.liste(() => { const n = this.nom(); this.prend("ASC", "DESC"); return n; })); }
    paire(a, b) { return !!this.prend(a) && this.veut(b); }         // ORDER, puis BY : s'il manque, c'est le mot suivant qui étonne
    marche() { return (this.prend("ON", "OFF") || this.faute()) === "ON"; }

    cond() { return super.expr(); }                                // une condition n'est pas une valeur : SELECT prix > 5 ne se dit pas
    xor() { return this.et(); }
    expr() { return this.somme(); }
    somme() { let a = this.produit(), o; while (o = this.prend("+", "-")) a = op(o, a, this.produit()); return a; }
    produit() { let a = this.unaire(), o; while (o = this.prend("*", "/", "%")) a = op(o, a, this.unaire()); return a; }
    unaire() { if (this.prend("+")) return this.unaire(); if (!this.prend("-")) return this.primaire(); const a = this.unaire(); return a.t === "lit" && a.v instanceof Dec ? lit(new Dec(-a.v.v, a.v.s)) : op("-", lit(zero), a); }
    compare() {
      const d = this.i; let x1, i1 = -1;
      if (this.est("UPDATE")) inconnu("UPDATE(…) dans un déclencheur"); if (this.prend("EXISTS")) return { t: "existe", q: this.entre(() => this.interne()) };
      if (this.est("(")) try { return this.entre(() => this.cond()); } catch (x) { if (!(x instanceof Refus) || x.n === undefined) throw x; x1 = x; i1 = this.i; this.i = d; }      // une condition entre parenthèses, ou une valeur qui commence par une parenthèse
      try {
        const a = this.expr(), o = this.prend("=", "<>", "!=", "<", ">", "<=", ">=");
        if (o) { const q = this.prend("ANY", "SOME", "ALL"), p = o === "!=" ? "<>" : o; return q ? { t: "tous", o: p, a, q: this.entre(() => this.interne()), tous: q === "ALL" } : op(p, a, this.expr()); }
        if (this.prend("IS")) { const non = !!this.prend("NOT"); this.veut("NULL"); return { t: "est", a, non, quoi: "NULL" }; }
        const non = !!this.prend("NOT");
        if (this.prend("LIKE")) { if (this.prend("%")) this.faute(); return { t: "like", a, b: this.expr(), ech: this.prend("ESCAPE") ? this.chaine() : null, non }; }
        if (this.prend("BETWEEN")) { const b = this.expr(); this.veut("AND"); return { t: "entre", a, b, c: this.expr(), non }; }
        if (this.prend("IN")) return this.entre(() => this.est("SELECT") ? { t: "dans", a, q: this.interne(), non } : { t: "dans", a, l: this.liste(() => this.expr()), non });
        if (non) this.faute(); const j = this.j.k === "fin" ? this.J[this.J.length - 2] : this.j; aLaLigne(j.ligne, () => refus(4145, j.k === "txt" ? j.v : j.brut));
      } catch (x) { throw i1 > this.i ? x1 : x; }
    }
    valeur() { return this.prend("DEFAULT") ? { t: "defaut" } : this.expr(); }
    primaire() {
      const j = this.j, apres = this.J[this.i + 1] || {};
      if (j.k === "num") { this.i++; return lit(/e/i.test(j.v) ? +j.v : exact(j.v)); }
      if (j.k === "txt") { this.i++; return { ...lit(j.n ? j.v : latin(j.v)), u: j.n }; }
      if (j.k === "var") return this.variable();
      if (this.prend("(")) { const e = this.est("SELECT") ? { t: "sous", q: this.interne() } : this.expr(); this.veut(")"); return e; }
      if (this.prend("NULL")) return lit(null);
      if (this.prend("CURRENT_TIMESTAMP")) return { t: "fn", n: "GETDATE", dit: "getdate", args: [], l: j.ligne };
      if (this.prend("CASE")) {
        const sur = this.est("WHEN") ? null : this.expr(), cas = []; while (this.prend("WHEN")) { const si = sur ? this.expr() : this.cond(); this.veut("THEN"); cas.push([si, this.expr()]); }
        if (!cas.length) this.faute(); const sinon = this.prend("ELSE") ? this.expr() : lit(null); this.veut("END"); return { t: "cas", sur, cas, sinon };
      }
      if (j.k === "mot" && apres.u === "(" && (!RESERVES.has(j.u) || APPELS.has(j.u))) return this.fonction();
      const l = [this.nom()]; while (this.prend(".")) l.push(this.nom());
      if (this.prend("(")) { const args = this.est(")") ? [] : this.liste(() => this.valeur()); this.veut(")"); return { t: "fn", n: l.join("."), perso: l, args, l: j.ligne }; }
      if (this.est("COLLATE")) inconnu("COLLATE");
      return { t: "col", n: l.pop(), ...(l.length ? { q: l.pop() } : {}), l: j.ligne };
    }
    fonction() {
      const j = this.J[this.i++], n = j.u, f = { t: "fn", n, dit: bas(j.v), ecrit: j.v, args: [], l: j.ligne }; this.veut("(");
      if (/^(TRY_)?CAST$/.test(n)) { const a = this.expr(); this.veut("AS"); const type = this.type(30); this.veut(")"); return { t: "cast", a, type, doux: n !== "CAST" }; }
      if (/CONVERT$/.test(n)) { const type = this.type(30); this.veut(","); const a = this.expr(), style = this.prend(",") ? this.expr() : null; this.veut(")"); return { t: "cast", a, type, style, doux: n !== "CONVERT" }; }
      if (n === "IIF") { const c = this.cond(); this.veut(","); const a = this.expr(); this.veut(","); const b = this.expr(); this.veut(")"); return { t: "cas", sur: null, cas: [[c, a]], sinon: b }; }
      if (/^DATE(ADD|DIFF|PART|NAME)$/.test(n)) { const u = this.j; if (this.expr().t !== "col") aLaLigne(u.ligne, () => refus(1023, 1, f.dit)); f.unite = UNITES[u.u] || u.v; f.perdue = !UNITES[u.u]; if (!this.est(")")) this.veut(","); }      // d'abord un mot : day, month…
      if (this.est("*") && n === "COUNT") { this.i++; f.etoile = true; }
      else if (!this.est(")")) { if (AGREGATS.has(n) && this.prend("DISTINCT", "ALL") === "DISTINCT") f.distinct = true; f.args = this.liste(() => this.expr()); }
      this.veut(")");
      if (this.suite("WITHIN", "GROUP")) f.ordre = this.entre(() => (this.veut("ORDER", "BY"), this.ordres()));
      if (this.prend("OVER")) f.over = this.entre(() => this.cadre());
      if (FENETRES.has(n)) aLaLigne(j.ligne, () => !f.over ? refus(10753, n) : !f.over.ordre.length && refus(4112, n));
      return f;
    }

    /* Une requête : WITH, les SELECT et leurs réunions, l'ordre, la page. « interne » : elle est dans une autre. */
    requete() {
      const q = { t: "requete" };
      if (this.prend("WITH")) { q.ctes = this.liste(() => { const nom = this.nom(), cols = this.est("(") ? this.noms() : null; this.veut("AS"); return { nom, cols, rec: true, q: this.entre(() => this.interne()) }; }); if (this.est("INSERT", "UPDATE", "DELETE", "MERGE")) inconnu("WITH devant autre chose qu'un SELECT"); }
      q.corps = this.reunion(); return this.finir(q);
    }
    interne() { const j = this.j, q = this.requete(); if (q.ordre && !q.corps.top && !q.saut) aLaLigne(j.ligne, () => refus(1033)); return q; }
    finir(q) {
      if (this.paire("ORDER", "BY")) {
        q.ordre = this.ordres(); const lignes = () => this.prend("ROWS", "ROW") || this.faute(), j = this.j;
        if (this.prend("OFFSET")) { q.saut = this.expr(); lignes(); if (this.prend("FETCH")) { this.prend("NEXT", "FIRST") || this.faute(); q.limite = this.expr(); lignes(); this.veut("ONLY"); } if (q.corps.top) aLaLigne(j.ligne, () => refus(10741)); }
      }
      if (this.est("FOR", "OPTION")) inconnu(this.j.u + " à la fin d'une requête");
      return q;
    }
    terme() { if (!this.prend("(")) return this.coeur(); const q = this.requete(); this.veut(")"); return q; }
    coeur() {
      const l = this.j.ligne; if (!this.prend("SELECT")) this.faute(); const q = { t: "coeur", l, distinct: this.prend("DISTINCT", "ALL") === "DISTINCT" };
      if (this.prend("TOP")) { q.top = this.est("(") ? this.entre(() => this.expr()) : lit(nb(this.entier())); q.cent = !!this.prend("PERCENT"); q.egaux = this.suite("WITH", "TIES"); }
      q.items = this.liste(() => this.article()); if (this.est("INTO")) inconnu("SELECT … INTO");
      if (this.prend("FROM")) q.de = this.tables();
      if (this.prend("WHERE")) q.ou = this.cond();
      if (this.paire("GROUP", "BY")) q.groupe = this.liste(() => this.expr());
      if (this.prend("HAVING")) q.ayant = this.cond();
      return q;
    }
    article() {                                                    // une colonne du SELECT ou de l'OUTPUT
      if (this.prend("*")) return { etoile: true };
      const j = this.j, [a, b] = [1, 2].map(k => this.J[this.i + k] || {});
      if (this.libre() && a.u === "." && b.u === "*") { this.i += 3; return { etoile: true, q: j.v, l: j.ligne }; }
      if (j.k === "var" && /^[-+*/]?=$/.test(a.u)) { const pose = this.variable(), o = this.J[this.i++].u, e = this.expr(); return { pose, e: o === "=" ? e : op(o[0], pose, e), nom: "" }; }
      if ((this.libre() || j.k === "txt") && a.u === "=") { this.i += 2; return { nom: j.v, e: this.expr() }; }
      const e = this.expr(), texte = () => this.j.k === "txt" ? this.chaine() : this.nom(), alias = this.prend("AS") || this.libre() || this.j.k === "txt" ? texte() : null;
      return { e, nom: alias !== null ? alias : e.t === "col" ? e.n : "" };
    }
    cadre() {                                                      // un mot seul, ici, serait le nom d'une fenêtre : il n'y en a jamais
      const l = this.J[this.i - 1].ligne, apres = this.J[this.i + 1]; if (this.libre() && !this.est("ROWS", "RANGE") && !(this.est("PARTITION") && apres.u === "BY")) { if (apres.u === "ORDER") refus(5362, this.nom()); this.i += apres.u === ")" ? 1 : 2; this.faute(); }
      return { ...super.cadre(), l };
    }
    jointures() {
      let a = this.table();
      for (; ;) {
        if (this.suite("CROSS", "JOIN")) { a = { t: "join", g: "INNER", a, b: this.table() }; continue; }
        if (this.est("CROSS", "OUTER")) inconnu("APPLY");
        const g = this.prend("INNER", "LEFT", "RIGHT", "FULL"); if (g && g !== "INNER") this.prend("OUTER");
        if (!this.prend("JOIN")) { if (g) { if (this.libre()) this.i++; this.faute(); } return a; }
        const b = this.table(); this.veut("ON"); a = { t: "join", g: g || "INNER", a, b, on: this.cond() };
      }
    }
    table() {
      const j = this.j;
      if (this.prend("(")) {
        let q; if (this.prend("VALUES")) q = this.liste(() => this.entre(() => ({ t: "coeur", l: j.ligne, items: this.liste(() => ({ e: this.expr(), nom: "" })) }))).reduce((a, b) => ({ t: "ens", o: "UNION", tout: true, a, b }));
        else if (this.est("SELECT")) q = this.interne(); else { const t = this.tables(); this.veut(")"); return t; }
        this.veut(")"); this.prend("AS"); return { t: "derivee", q: q.t === "requete" ? q : { t: "requete", corps: q }, alias: this.nom(), cols: this.est("(") ? this.noms() : null };
      }
      const t = { t: "table", l: j.ligne, ...this.cible() };
      if (this.prend("(")) { t.args = this.est(")") ? [] : this.liste(() => this.valeur()); this.veut(")"); }
      if (this.prend("AS") || this.libre()) t.alias = this.nom(); if (this.est("WITH") && (this.J[this.i + 1] || {}).u === "(") inconnu("les indications WITH (…) sur une table");
      return t;
    }
    cible() { const l = [this.nom()]; while (this.prend(".")) l.push(this.nom()); const nom = l.pop(), schema = l.pop(); if (/^(sys|information_schema)$/i.test(schema || "")) inconnu("les tables de " + schema); return { nom, dit: (schema ? schema + "." : "") + nom, ...(l.length ? { db: l.pop() } : {}) }; }

    type(defaut, rang = 1) {
      const j = this.j, n = { integer: "int", dec: "decimal", rowversion: "timestamp" }[bas(j.v)] || bas(j.v); this.nom();
      const taille = () => this.est("(") ? this.entre(() => this.liste(() => bas(this.j.v) === "max" ? (this.i++, 1 << 30) : this.entier())) : [];
      if (n in ENTIERS) return entier(n); if (n === "bit") return { k: "bit", nom: "bit" }; if (n === "float" || n === "real") { taille(); return DBL; }
      if (n === "decimal" || n === "numeric") { const [p = 18, s = 0] = taille(); return dec(p, s); }
      if (/^n?(var)?char$/.test(n)) { const [t = defaut] = taille(); return { ...txt(t, n[0] === "n"), nom: n, fixe: !/var/.test(n) }; }
      if (n === "date") return DATE; if (n === "datetime") return DATETIME; if (n === "datetime2") { const [s = 7] = taille(); return moment("datetime2", s); }
      if (/^(money|smallmoney|time|text|ntext|image|xml|uniqueidentifier|binary|varbinary|smalldatetime|datetimeoffset|timestamp|sql_variant|json|vector|geometry|geography|sysname)$/.test(n)) inconnu("le type " + n.toUpperCase());
      aLaLigne(j.ligne, () => defaut === 30 ? refus(243, j.v) : refus(2715, rang, j.v));
    }
    colonne(rang) {
      const nom = this.nom(); if (this.est("AS")) inconnu("les colonnes calculées"); const c = { nom, type: this.type(1, rang), def: null }, r = [];
      for (; ;) {
        const cn = this.prend("CONSTRAINT") ? this.nom() : undefined;
        if (this.suite("NOT", "NULL")) c.nul = false; else if (this.prend("NULL")) c.nul = true;
        else if (this.prend("IDENTITY")) c.auto = this.est("(") ? this.entre(() => { const a = this.entier(); this.veut(","); return [a, this.entier()]; }) : [1, 1];
        else if (this.prend("DEFAULT")) c.def = { nom: cn, e: this.expr() };
        else if (this.est("REFERENCES")) r.push({ g: "fk", nom: cn, cols: [nom], sur: nom, ...this.renvoi() });
        else if (this.est("PRIMARY", "UNIQUE", "CHECK", "FOREIGN")) r.push({ ...this.regle(cn, nom), sur: nom });
        else if (cn !== undefined) this.faute(); else break;
      }
      return { c, r };
    }
    regle(nom, sur) {
      if (nom === undefined && this.prend("CONSTRAINT")) nom = this.nom(); const groupe = () => ({ groupe: this.prend("CLUSTERED", "NONCLUSTERED") }), cols = () => sur && !this.est("(") ? [sur] : this.noms();
      if (this.suite("PRIMARY", "KEY")) return { g: "pk", nom, ...groupe(), cols: cols() };
      if (this.prend("UNIQUE")) return { g: "uni", nom, ...groupe(), cols: cols() };
      if (this.suite("FOREIGN", "KEY")) return { g: "fk", nom, cols: cols(), ...this.renvoi() };
      if (this.prend("CHECK")) return { g: "check", nom, e: this.entre(() => this.cond()) };
      if (this.prend("DEFAULT")) { const e = this.expr(); this.veut("FOR"); return { g: "def", nom, e, col: this.nom() }; }
      return this.faute();
    }
    renvoi() {
      this.veut("REFERENCES"); const f = { ref: this.cible(), refs: this.est("(") ? this.noms() : null };
      while (this.prend("ON")) { const q = this.prend("DELETE", "UPDATE") || this.faute(); f[q === "DELETE" ? "suppr" : "maj"] = this.prend("CASCADE") || (this.suite("NO", "ACTION") ? "" : this.suite("SET", "NULL") ? "NULL" : this.suite("SET", "DEFAULT") ? "DEFAULT" : this.faute()); }
      return f;
    }
    elements() { const o = { cols: [], regles: [] }; do { if (this.est(")")) break; if (this.est("CONSTRAINT", "PRIMARY", "UNIQUE", "FOREIGN", "CHECK", "DEFAULT")) o.regles.push(this.regle()); else { if (this.est("INDEX")) inconnu("INDEX dans CREATE TABLE"); const { c, r } = this.colonne(o.cols.length + 1); o.cols.push(c); o.regles.push(...r); } } while (this.prend(",")); return o; }

    /* Un ordre : le premier mot dit lequel. Le point-virgule est facultatif, sauf devant WITH et THROW, et après MERGE. */
    lot(...fins) {
      const l = [];
      for (let ferme = true; ;) {
        while (this.prend(";")) ferme = true;
        if (this.j.k === "fin" || this.est(...fins)) return l;
        if (!ferme && this.est("WITH")) aLaLigne(this.j.ligne, () => refus(319)); if (!ferme && this.est("THROW")) this.faute();
        l.push(this.ordre()); ferme = false; if (l[l.length - 1].t === "merge" && !this.est(";")) aLaLigne(this.J[this.i - (this.j.k === "fin" ? 1 : 0)].ligne, () => refus(10713));
      }
    }
    bloc(mot) { const l = this.lot("END"); if (!l.length && mot !== "CATCH") { if (mot) this.prend("END"); this.faute(); } this.veut("END"); if (mot) this.veut(mot); return l; }
    ordre() {
      const j = this.j; if (this.est("SELECT", "WITH")) return { ...this.requete(), l: j.ligne };
      if (j.u === "FETCH") aLaLigne(j.ligne, () => /^(NEXT|FIRST)$/.test(this.J[this.i + 1].u) ? refus(153, this.J[this.i + 1].v, "FETCH") : inconnu("FETCH"));
      if (!Object.prototype.hasOwnProperty.call(ORDRES, j.u || "")) { if (/^(RAISERROR|GRANT|DENY|REVOKE|BACKUP|RESTORE|WAITFOR|GOTO|SAVE|DBCC|CHECKPOINT|KILL|OPEN|CLOSE|DEALLOCATE|BULK)$/.test(j.u)) inconnu(j.u); if (j.u === "END") this.i++; if (this.i || !this.libre()) this.faute(); return { ...ORDRES.EXEC(this), l: j.ligne }; }      // un nom, tout au début du lot : la procédure qui s'appelle ainsi
      this.i++; return { ...ORDRES[j.u](this, j), l: j.ligne };
    }
    poses() {
      return this.liste(() => {
        const j = this.j; if (j.k === "var") inconnu("SET @variable = … dans un UPDATE");
        const n = this.nom(), c = { t: "col", l: j.ligne, ...(this.prend(".") ? { q: n, n: this.nom() } : { n }) }, o = this.prend("=", "+=", "-=", "*=", "/=") || this.faute(), e = this.valeur(); return { c, e: o === "=" ? e : op(o[0], c, e) };
      });
    }
    rendre() { if (!this.prend("OUTPUT")) return; const l = this.liste(() => this.article()); if (this.est("INTO")) inconnu("OUTPUT … INTO"); return l; }
    params() { return this.liste(() => { const v = this.variable(); this.prend("AS"); return { nom: v.n, dit: v.dit, type: this.type(1), def: this.prend("=") ? this.expr() : undefined, sortie: !!this.prend("OUTPUT", "OUT") }; }); }
    /* Vues, procédures, fonctions, déclencheurs : toujours en tête de leur lot, et seuls dedans. */
    objet(g, sorte, premier) {
      const o = { t: "objet", g, sorte, ...this.cible() }; if (this.J[0] !== premier) avec({ ligne: premier.ligne, ...(g === "PROCEDURE" ? { proc: o.nom } : { e: { VIEW: 9, FUNCTION: 4, TRIGGER: 6 }[g] }) }, () => refus(111, SEULS[g]));
      return avec({ proc: o.nom }, () => this.suiteObjet(g, o));
    }
    suiteObjet(g, o) {
      if (g === "VIEW") { if (this.est("(")) o.cols = this.noms(); this.veut("AS"); o.q = this.interne(); }
      else if (g === "PROCEDURE") { const p = this.prend("("); o.params = this.j.k === "var" ? this.params() : []; if (p) this.veut(")"); if (this.est("WITH")) inconnu("WITH dans une procédure"); this.veut("AS"); o.corps = this.lot(); if (!o.corps.length && this.J[this.i - 1].u !== ";") this.faute(); }
      else if (g === "FUNCTION") {
        this.veut("("); o.params = this.est(")") ? [] : this.params(); this.veut(")", "RETURNS"); if (this.j.k === "var") inconnu("les fonctions à table déclarée");
        if (this.prend("TABLE")) { this.prend("AS"); if (this.est("BEGIN")) refus(178); this.veut("RETURN"); const p = this.est("(") && this.prend("("); o.q = this.interne(); if (p) this.veut(")"); }
        else { o.type = this.type(1); this.prend("AS"); if (!this.est("BEGIN")) avec({ e: 31, ligne: this.j.ligne }, () => refus(102, this.j.brut)); this.veut("BEGIN"); o.corps = this.bloc(); if (o.corps[o.corps.length - 1].t !== "retour") refus(455); }
      } else {
        this.veut("ON"); o.sur = this.cible(); o.quand = this.suite("INSTEAD", "OF") ? "INSTEAD" : this.prend("AFTER", "FOR") ? "AFTER" : this.libre() ? aLaLigne(this.j.ligne, () => refus("195t", this.j.v)) : this.faute(); o.quoi = this.liste(() => this.prend("INSERT", "UPDATE", "DELETE") || this.faute()); this.veut("AS"); o.corps = this.lot(); if (!o.corps.length) this.faute();
      }
      while (this.prend(";")); if (this.j.k !== "fin") this.faute(); return o;
    }
  }
  const GENRES = { VIEW: "VIEW", PROC: "PROCEDURE", PROCEDURE: "PROCEDURE", FUNCTION: "FUNCTION", TRIGGER: "TRIGGER" };
  const ORDRES = {
    INSERT(p) {
      p.prend("INTO"); const o = { t: "insert", ...p.cible() }; if (p.est("(")) o.cols = p.noms(); o.rend = p.rendre();
      if (p.prend("VALUES")) o.valeurs = p.liste(() => p.entre(() => p.liste(() => p.valeur()))); else if (p.suite("DEFAULT", "VALUES")) Object.assign(o, { cols: [], valeurs: [[]] });
      else if (p.est("SELECT") || (p.est("(") && (p.J[p.i + 1].u === "SELECT" || (p.i++, p.faute())))) o.q = p.requete(); else if (p.est("EXEC", "EXECUTE")) inconnu("INSERT … EXEC"); else p.faute();
      return o;
    },
    UPDATE(p) { if (p.est("TOP")) inconnu("UPDATE TOP"); const o = { t: "update", ...p.cible() }; p.veut("SET"); o.pose = p.poses(); o.rend = p.rendre(); if (p.prend("FROM")) o.de = p.tables(); if (p.prend("WHERE")) o.ou = p.cond(); return o; },
    DELETE(p) { if (p.est("TOP")) inconnu("DELETE TOP"); p.prend("FROM"); const o = { t: "delete", ...p.cible() }; o.rend = p.rendre(); if (p.prend("FROM")) o.de = p.tables(); if (p.prend("WHERE")) o.ou = p.cond(); return o; },
    MERGE(p) {
      p.prend("INTO"); const o = { t: "merge", ...p.cible(), cas: [] }; if (p.prend("AS") || p.libre()) o.alias = p.nom(); p.veut("USING"); o.src = p.table(); p.veut("ON"); o.on = p.cond();
      while (p.est("WHEN")) {
        const ligne = p.j.ligne; p.i++; const non = !!p.prend("NOT"); p.veut("MATCHED"); const cote = non && p.prend("BY") ? p.prend("SOURCE", "TARGET") || p.faute() : "TARGET", c = { quand: !non ? "LES DEUX" : cote, si: p.prend("AND") ? p.cond() : null }; p.veut("THEN");
        if (c.quand === "TARGET") { if (p.est("UPDATE", "DELETE")) aLaLigne(ligne, () => refus(10710, p.j.u, "WHEN NOT MATCHED")); p.veut("INSERT"); if (p.est("(")) c.cols = p.noms(); p.veut("VALUES"); c.valeurs = p.entre(() => p.liste(() => p.valeur())); } else if (p.prend("UPDATE")) { p.veut("SET"); c.pose = p.poses(); } else { if (p.est("INSERT")) aLaLigne(ligne, () => refus(10711, "INSERT", non ? "WHEN NOT MATCHED BY SOURCE" : "WHEN MATCHED")); p.veut("DELETE"); }
        o.cas.push(c);
      }
      if (!o.cas.length) p.faute(); o.rend = p.rendre(); return o;
    },
    TRUNCATE(p) { p.veut("TABLE"); return { t: "truncate", ...p.cible() }; },
    CREATE(p, j) {
      const sorte = p.suite("OR", "ALTER") ? "OU" : "", unique = p.prend("UNIQUE"), groupe = p.prend("CLUSTERED", "NONCLUSTERED");
      if (p.prend("INDEX")) { const index = p.nom(); p.veut("ON"); const o = { t: "index", index, unique: !!unique, groupe, ...p.cible(), cols: p.noms() }; if (p.prend("INCLUDE")) p.noms(); if (p.est("WHERE")) inconnu("les index filtrés"); return o; }
      if (unique || groupe) p.faute(); if (p.prend("DATABASE")) return { t: "creerBase", base: p.nom() };
      if (p.prend("TABLE")) { const c = p.cible(); return { t: "creerTable", ...c, ...p.entre(() => p.elements()) }; }
      const g = p.prend(...Object.keys(GENRES)); if (!g) { if (/^(SCHEMA|TYPE|SEQUENCE|LOGIN|USER|ROLE|SYNONYM|STATISTICS)$/.test(p.j.u)) inconnu("CREATE " + p.j.u); p.faute(); } return p.objet(GENRES[g], sorte, j);
    },
    ALTER(p, j) {
      const g = p.prend(...Object.keys(GENRES)); if (g) return p.objet(GENRES[g], "ALTER", j);
      if (p.est("DATABASE", "INDEX", "LOGIN", "USER", "ROLE", "SCHEMA")) inconnu("ALTER " + p.j.u); p.veut("TABLE"); const o = { t: "alter", ...p.cible(), quoi: [] };
      if (p.est("WITH", "CHECK", "NOCHECK")) inconnu(p.j.u + " dans ALTER TABLE");
      if (p.prend("ADD")) o.quoi.push({ a: "ajoute", ...p.elements() });
      else if (p.prend("DROP")) do { const quoi = p.prend("COLUMN", "CONSTRAINT") || (o.quoi.length ? o.quoi[0].a === "sansCol" ? "COLUMN" : "CONSTRAINT" : p.libre() ? "CONSTRAINT" : p.faute()), si = p.suite("IF", "EXISTS"); o.quoi.push({ a: quoi === "COLUMN" ? "sansCol" : "sansRegle", nom: p.nom(), si }); } while (p.prend(","));
      else if (p.prend("ALTER")) { p.veut("COLUMN"); const nom = p.nom(), type = p.type(1); o.quoi.push({ a: "change", nom, type, nul: p.suite("NOT", "NULL") ? false : (p.prend("NULL"), true) }); }
      else if (p.est("ENABLE", "DISABLE")) { const actif = p.prend("ENABLE", "DISABLE") === "ENABLE"; p.veut("TRIGGER"); return { t: "eveiller", actif, noms: p.prend("ALL") ? null : p.liste(() => p.nom()), sur: o }; }
      else p.faute(); return o;
    },
    DROP(p) {
      const g = p.prend("TABLE", "DATABASE", "INDEX", ...Object.keys(GENRES)); if (!g) p.faute(); const si = p.suite("IF", "EXISTS");
      if (g === "INDEX") { const index = p.nom(); p.veut("ON"); return { t: "sansIndex", index, si, ...p.cible() }; }
      return { t: "drop", g: GENRES[g] || g, si, noms: p.liste(() => p.cible()) };
    },
    ENABLE(p, j) { p.veut("TRIGGER"); const noms = p.prend("ALL") ? null : p.liste(() => p.cible().nom); p.veut("ON"); return { t: "eveiller", actif: j.u === "ENABLE", noms, sur: p.cible() }; },
    USE(p) { return { t: "use", base: p.nom() }; },
    DECLARE(p) { const j = p.j, k = p.J[p.i + 1] || {}; if (p.libre() && k.k === "mot" && k.u !== "CURSOR") aLaLigne(j.ligne, () => refus("155c", k.v)); return { t: "declare", vars: p.liste(() => { const v = p.variable(); p.prend("AS"); if (p.est("TABLE", "CURSOR")) inconnu("les variables de type " + p.j.u); const type = p.type(1); return { v, type, e: p.prend("=") ? p.expr() : null }; }) }; },
    SET(p) {
      if (p.j.k === "var") { const v = p.variable(), o = p.prend("=", "+=", "-=", "*=", "/=") || p.faute(), e = p.expr(); return { t: "set", v, e: o === "=" ? e : op(o[0], v, e) }; }
      if (p.prend("IDENTITY_INSERT")) return { t: "forcer", ...p.cible(), oui: p.marche() };
      const n = p.nom().toUpperCase(); if (p.est("=")) p.faute(); const oui = /^(NOCOUNT|XACT_ABORT|ANSI_NULLS|QUOTED_IDENTIFIER)$/.test(n) ? p.marche() : inconnu("SET " + n); if (/^[AQ]/.test(n) && !oui) inconnu("SET " + n + " OFF"); return { t: "option", n, oui };
    },
    PRINT(p) { return { t: "print", e: p.expr() }; },
    IF(p) { const c = p.cond(), alors = p.ordre(), d = p.i; while (p.prend(";")); if (!p.prend("ELSE")) { p.i = d; return { t: "si", c, alors }; } return { t: "si", c, alors, sinon: p.ordre() }; },
    WHILE(p) { const c = p.cond(); return { t: "tantque", c, corps: p.ordre() }; },
    BREAK() { return { t: "sortir", ou: "BREAK" }; }, CONTINUE() { return { t: "sortir", ou: "CONTINUE" }; },
    RETURN(p) { return { t: "retour", e: p.j.k === "fin" || p.est(";") || (p.j.k === "mot" && RESERVES.has(p.j.u) && !/^(NULL|CASE|LEFT|RIGHT|CONVERT|TRY_CONVERT|COALESCE|NULLIF|CURRENT_TIMESTAMP)$/.test(p.j.u)) ? null : p.expr() }; },
    BEGIN(p, j) {
      if (p.est("CATCH")) p.faute(j);
      if (p.prend("TRAN", "TRANSACTION")) { if (p.libre()) p.nom(); return { t: "debut" }; }
      if (p.prend("TRY")) { const corps = p.bloc("TRY"); p.veut("BEGIN", "CATCH"); p.secours = (p.secours || 0) + 1; const secours = p.bloc("CATCH"); p.secours--; return { t: "essayer", corps, secours }; }
      return { t: "bloc", corps: p.bloc() };
    },
    COMMIT(p) { if (p.prend("TRAN", "TRANSACTION", "WORK") && p.libre()) p.nom(); return { t: "commit" }; },
    ROLLBACK(p) { if (p.prend("TRAN", "TRANSACTION", "WORK") && p.libre()) p.nom(); return { t: "rollback" }; },
    THROW(p, j) {
      if (p.j.k === "txt") p.faute(); if (!/num|var/.test(p.j.k)) { if (!p.secours) aLaLigne(j.ligne, () => refus(10704)); return { t: "throw" }; }
      const un1 = () => /num|txt|var/.test(p.j.k) ? p.primaire() : p.faute(), a = [un1()]; p.veut(","); a.push(un1()); p.veut(","); a.push(un1()); return { t: "throw", a };
    },
    EXEC(p) {
      if (p.est("(")) inconnu("EXEC ('…')"); let r = null; if (p.j.k === "var") { r = p.variable(); p.veut("="); }
      const o = { t: "exec", r, ...p.cible(), args: [] }, fin = () => p.j.k === "fin" || p.est(";") || (p.j.k === "mot" && RESERVES.has(p.j.u) && !p.est("NULL", "DEFAULT"));
      const val = () => p.prend("DEFAULT") ? { t: "defaut" } : p.prend("-") ? p.j.k === "num" ? op("-", lit(zero), p.primaire()) : p.faute() : p.libre() ? { ...lit(p.nom()), u: true } : /num|txt|var/.test(p.j.k) || p.est("NULL") ? p.primaire() : (p.prend("("), p.faute());      // ici, ni calcul ni fonction : une valeur, ou une variable
      if (!fin()) o.args = p.liste(() => { const v = p.j.k === "var" && p.J[p.i + 1].u === "=" ? p.variable() : null; if (v) p.i++; const l = p.j.ligne, e = val(), sortie = !!p.prend("OUTPUT", "OUT"); if (sortie && e.t !== "var") aLaLigne(l, () => refus(179)); return { v, e, sortie }; }); const mele = o.args.findIndex((a, i) => i && !a.v && o.args[i - 1].v); if (mele > 0) aLaLigne(p.j.ligne, () => refus(119, mele + 1)); if (p.prend("(")) p.faute();
      return o;
    }
  };
  ORDRES.EXECUTE = ORDRES.EXEC; ORDRES.DISABLE = ORDRES.ENABLE;

  /* ---------- 4. les fonctions ----------
     nom : [ses arguments, le type rendu, le calcul]. t un texte, i un entier, d une date, n un nombre, « ? » facultatif ; un NULL rend NULL.
     « * » : la fonction reçoit tout tel quel, avec les types. */
  const rendTexte = (...ts) => txt(4000, ts.some(t => t.u)), pareil = t => t, cale = (n, l = 2) => String(n).padStart(l, "0");
  const CULTURES = { "en-us": [MOIS, JOURS, ".", ",", "M/d/yyyy", "dddd, MMMM d, yyyy"], "fr-fr": ["janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" "), "dimanche lundi mardi mercredi jeudi vendredi samedi".split(" "), ",", null, "dd/MM/yyyy", "dddd d MMMM yyyy"] };
  CULTURES["fr-be"] = [...CULTURES["fr-fr"].slice(0, 4)];
  function formater(v, t, f, culture = "en-US") {
    const [mois, jours, virgule, millier, court, long] = CULTURES[bas(culture)] || inconnu("la langue « " + culture + " » dans FORMAT");
    if (/date|moment/.test(t.k)) {
      if (f.length === 1) f = (f === "d" ? court : f === "D" ? long : null) || inconnu("le format « " + f + " »"); const d = new Date(lire(v)), h = d.getUTCHours();
      const M = { d: d.getUTCDate(), dd: cale(d.getUTCDate()), ddd: jours[d.getUTCDay()].slice(0, 3), dddd: jours[d.getUTCDay()], M: d.getUTCMonth() + 1, MM: cale(d.getUTCMonth() + 1), MMMM: mois[d.getUTCMonth()], yy: String(d.getUTCFullYear()).slice(2), yyyy: d.getUTCFullYear(), H: h, HH: cale(h), h: h % 12 || 12, hh: cale(h % 12 || 12), m: d.getUTCMinutes(), mm: cale(d.getUTCMinutes()), s: d.getUTCSeconds(), ss: cale(d.getUTCSeconds()), tt: h < 12 ? "AM" : "PM" };
      return f.replace(/'([^']*)'|d+|M+|y+|H+|h+|m+|s+|t+/g, (x, litteral) => litteral !== undefined ? litteral : x in M ? M[x] : inconnu("« " + x + " » dans FORMAT"));
    }
    const m = /^[NF](\d+)$/i.exec(f) || /^(#,##)?0+(?:\.(0+))?$/.exec(f) || (/^D\d+$/i.test(f) && t.k === "int" && [0, 0]) || inconnu("le format « " + f + " »"), grouper = /^N|^#/i.test(f), apres = /^[NF]/i.test(f) ? +m[1] : (m[2] || "").length;
    const [e, c] = String((v instanceof Dec ? v : exact(v.toFixed(12))).a(apres)).split("."), devant = /^D/i.test(f) ? +f.slice(1) : /^0/.test(f) ? f.split(".")[0].length : 1, plein = e.replace(/\d+/, x => x.padStart(devant, "0"));
    return (grouper ? plein.replace(/\B(?=(\d{3})+(?!\d))/g, () => millier || inconnu("les milliers dans cette langue")) : plein) + (c ? virgule + c : "");
  }
  /* Le nombre de frontières franchies : du 31 décembre au 1er janvier, une année. */
  const bornes = { year: d => d.getUTCFullYear(), quarter: d => d.getUTCFullYear() * 4 + Math.floor(d.getUTCMonth() / 3), month: d => d.getUTCFullYear() * 12 + d.getUTCMonth(), week: d => Math.floor((d / 864e5 + 4) / 7), day: d => Math.floor(d / 864e5), dayofyear: d => Math.floor(d / 864e5), weekday: d => Math.floor(d / 864e5), hour: d => Math.floor(d / 36e5), minute: d => Math.floor(d / 6e4), second: d => Math.floor(d / 1e3) };
  const PARTIES = { year: d => d.getUTCFullYear(), quarter: d => Math.floor(d.getUTCMonth() / 3) + 1, month: d => d.getUTCMonth() + 1, day: d => d.getUTCDate(), dayofyear: d => Math.floor((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5) + 1, weekday: d => d.getUTCDay() + 1, hour: d => d.getUTCHours(), minute: d => d.getUTCMinutes(), second: d => d.getUTCSeconds() };
  function ajouter(unite, n, ms) {
    const pas = { week: 6048e5, day: 864e5, dayofyear: 864e5, weekday: 864e5, hour: 36e5, minute: 6e4, second: 1e3 }[unite]; if (pas) return ms + n * pas;
    const d = new Date(ms), j = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n * { year: 12, quarter: 3, month: 1 }[unite]); d.setUTCDate(Math.min(j, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return +d;
  }
  const arrondi = (x, n) => { const k = 10n ** BigInt(x.s - n), a = x.v < 0n ? -x.v : x.v, r = (a + k / 2n) / k * k; return new Dec(x.v < 0n ? -r : r, x.s); };
  const coller = l => l.map(([v, t]) => v === null ? "" : enTexte(v, t));
  const erreur = (type, f) => ["", type, b => b.erreur ? f(b.erreur) : null];
  const FN = {
    LEN: ["t", INT, (b, s) => nb(sansFin(s).length)], UPPER: ["t", rendTexte, (b, s) => s.toUpperCase()], LOWER: ["t", rendTexte, (b, s) => s.toLowerCase()], LTRIM: ["t", rendTexte, (b, s) => s.replace(/^ +/, "")], RTRIM: ["t", rendTexte, (b, s) => sansFin(s)], TRIM: ["t", rendTexte, (b, s) => sansFin(s.replace(/^ +/, ""))],
    LEFT: ["ti", rendTexte, (b, s, n) => s.slice(0, Math.max(0, n))], RIGHT: ["ti", rendTexte, (b, s, n) => n > 0 ? s.slice(-n) : ""], SUBSTRING: ["tii", rendTexte, (b, s, d, n) => s.slice(Math.max(0, d - 1), Math.max(0, +d + +n - 1))],
    REPLACE: ["ttt", rendTexte, (b, s, x, y) => x ? s.replace(RegExp(x.replace(/[^\p{L}\p{N}\s]/gu, "\\$&"), "giu"), () => y) : s], REPLICATE: ["ti", rendTexte, (b, s, n) => s.repeat(Math.max(0, n))], SPACE: ["i", txt(8000), (b, n) => " ".repeat(Math.max(0, n))], REVERSE: ["t", rendTexte, (b, s) => [...s].reverse().join("")],
    STUFF: ["tiit", rendTexte, (b, s, d, n, x) => d < 1 || d > s.length ? null : s.slice(0, d - 1) + x + s.slice(+d - 1 + +n)], CHARINDEX: ["tti?", INT, (b, x, s, d = 1) => nb(x ? s.toLowerCase().indexOf(x.toLowerCase(), Math.max(0, d - 1)) + 1 : 0)],
    CONCAT: ["*2-254", rendTexte, (b, l) => coller(l).join("")], CONCAT_WS: ["*3-254", rendTexte, (b, [s, ...l]) => coller(l.filter(x => x[0] !== null)).join(s[0] === null ? "" : enTexte(...s))],
    GETDATE: ["", DATETIME, b => poser(lire(b.maintenant), DATETIME)], SYSDATETIME: ["", DATETIME2, b => poser(lire(b.maintenant), DATETIME2)],
    YEAR: ["d", INT, (b, d) => nb(PARTIES.year(d))], MONTH: ["d", INT, (b, d) => nb(PARTIES.month(d))], DAY: ["d", INT, (b, d) => nb(PARTIES.day(d))], EOMONTH: ["di?", DATE, (b, d, n = 0) => poser(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1 + +n, 0), DATE)],
    DATEFROMPARTS: ["iii", DATE, (b, a, m, j) => { const t = lire(a + "-" + cale(m) + "-" + cale(j)); return t ? poser(t, DATE) : inconnu("une date impossible dans DATEFROMPARTS"); }],
    DATEADD: ["id", (n, d) => d.k === "txt" || d.k === "rien" ? DATETIME : d, (b, n, d, t, u) => poser(ajouter(u, +n, +d), t)], DATEDIFF: ["dd", INT, (b, x, y, t, u) => nb(bornes[u](y) - bornes[u](x))], DATEPART: ["d", INT, (b, d, t, u) => nb((PARTIES[u] || (() => inconnu("DATEPART(" + u + ")")))(d))],
    DATENAME: ["d", txt(30, true), (b, d, t, u) => u === "month" ? MOIS[d.getUTCMonth()] : u === "weekday" ? JOURS[d.getUTCDay()] : String((PARTIES[u] || (() => inconnu("DATENAME(" + u + ")")))(d))],
    FORMAT: ["*2-3", txt(4000, true), (b, [v, f, c]) => v[0] === null || f[0] === null ? null : formater(v[0], v[1], f[0], c && c[0])],
    ISNULL: ["*2-2", (a, b) => a.k === "rien" ? b : a, (b, [x, y], t) => x[0] === null ? convertir(y[0], y[1], t) : x[0]], COALESCE: ["*2-99", (...l) => l.reduce(commun), (b, l, t) => { const x = l.find(y => y[0] !== null); return x ? convertir(x[0], x[1], t) : null; }],
    NULLIF: ["*2-2", pareil, (b, [x, y]) => b.rapport(x[0], x[1], y[0], y[1]) === 0 ? null : x[0]], CHOOSE: ["*2-99", (i, ...l) => l.reduce(commun), (b, [i, ...l], t) => { const x = i[0] === null ? null : l[i[0] - 1]; return x ? convertir(x[0], x[1], t) : null; }],
    ABS: ["n", pareil, (b, x) => typeof x === "number" ? Math.abs(x) : new Dec(x.v < 0n ? -x.v : x.v, x.s)], SIGN: ["n", pareil, (b, x, t) => typeof x === "number" ? Math.sign(x) : nb(Math.sign(+x)).a(x.s)], SQRT: ["n", DBL, (b, x) => x < 0 ? inconnu("la racine d'un nombre négatif") : Math.sqrt(x)],
    CEILING: ["n", t => t.k === "dec" ? dec(t.p, 0) : t, (b, x) => typeof x === "number" ? Math.ceil(x) : nb(x.v > 0n ? (x.v + 10n ** BigInt(x.s) - 1n) / 10n ** BigInt(x.s) : x.v / 10n ** BigInt(x.s))], FLOOR: ["n", t => t.k === "dec" ? dec(t.p, 0) : t, (b, x) => typeof x === "number" ? Math.floor(x) : nb(x.v < 0n ? (x.v - 10n ** BigInt(x.s) + 1n) / 10n ** BigInt(x.s) : x.v / 10n ** BigInt(x.s))],
    ROUND: ["ni", pareil, (b, x, n) => typeof x === "number" ? +(Math.round(x * 10 ** +n) / 10 ** +n) : +n >= x.s ? x : arrondi(x, +n)], POWER: ["ni", t => t.k === "dec" ? dec(38, t.s) : t, (b, x, n, t) => typeof x === "number" ? x ** +n : t.k === "int" ? convertir(nb(+n < 0 ? 0 : x.v ** BigInt(+n)), GRAND, t) : exact(((+x) ** +n).toFixed(t.s))],
    SCOPE_IDENTITY: ["", dec(38, 0), b => b.cadre.identite], DB_NAME: ["", txt(128, true), b => b.db], OBJECT_ID: ["tt?", INT, (b, n) => b.objet(n.replace(/^.*\./, "").replace(/[[\]]/g, "")) ? nb(1) : null], XACT_STATE: ["", entier("smallint"), b => nb(!b.trans ? 0 : b.trans.perdue ? -1 : 1)],
    ERROR_MESSAGE: erreur(txt(4000, true), x => x.message), ERROR_NUMBER: erreur(INT, x => nb(x.n)), ERROR_LINE: erreur(INT, x => nb(x.ligne)), ERROR_SEVERITY: erreur(INT, x => nb(x.g)), ERROR_STATE: erreur(INT, x => nb(x.e)), ERROR_PROCEDURE: erreur(txt(128, true), x => x.proc || null)
  };
  const AILLEURS = mots(`ASCII CHAR NCHAR UNICODE SOUNDEX DIFFERENCE PATINDEX QUOTENAME STR TRANSLATE STRING_ESCAPE STRING_SPLIT DATALENGTH ISDATE ISNUMERIC ISJSON NEWID NEWSEQUENTIALID RAND ACOS ASIN ATAN ATN2 COS COT DEGREES EXP LOG LOG10 PI RADIANS SIN SQUARE TAN GETUTCDATE SYSUTCDATETIME
    SYSDATETIMEOFFSET SWITCHOFFSET TODATETIMEOFFSET TIMEFROMPARTS DATETIMEFROMPARTS DATETIME2FROMPARTS DATE_BUCKET DATETRUNC GREATEST LEAST PARSE TRY_PARSE JSON_VALUE JSON_QUERY JSON_OBJECT JSON_ARRAY HASHBYTES CHECKSUM BINARY_CHECKSUM OBJECT_NAME COL_LENGTH COL_NAME USER_NAME SUSER_NAME SUSER_SNAME APP_NAME
    HOST_NAME IDENT_CURRENT IDENT_SEED IDENT_INCR ROWCOUNT_BIG VAR VARP STDEV STDEVP COUNT_BIG APPROX_COUNT_DISTINCT CUME_DIST PERCENT_RANK PERCENTILE_CONT PERCENTILE_DISC GROUPING GROUPING_ID FORMATMESSAGE REGEXP_LIKE SERVERPROPERTY DATABASEPROPERTYEX OBJECTPROPERTY`);
  const arite = a => a[0] === "*" ? a.slice(1).split("-").map(Number) : [a.replace(/.\?/g, "").length, a.replace(/\?/g, "").length];

  /* ---------- 5. calculer ---------- */
  const VERBES = { "-": "subtract", "*": "multiply", "/": "divide", "%": "modulo" };
  /* LIKE : % n'importe quoi, _ un caractère, [A-D] un parmi ceux-là, [^A-D] un qui n'en est pas. */
  const motif = (m, ech) => {
    const l = [], pareils = (c, d) => ORDRE.compare(c, d) === 0;
    for (let i = 0; i < m.length; i++) {
      const c = m[i], fin = c === "[" ? m.indexOf("]", i + 2) : -1; if (c === ech && i + 1 < m.length) { const d = m[++i]; l.push(x => pareils(x, d)); } else if (c === "%") l.push("%"); else if (c === "_") l.push(() => true);
      else if (fin > 0) { const non = m[i + 1] === "^", dedans = m.slice(i + (non ? 2 : 1), fin), plages = [...dedans.matchAll(/([^])-([^])|([^])/g)].map(p => p[3] ? [p[3], p[3]] : [p[1], p[2]]); l.push(x => plages.some(([a, b]) => ORDRE.compare(x, a) >= 0 && ORDRE.compare(x, b) <= 0) !== non); i = fin; }
      else l.push(x => pareils(x, c));
    }
    return l;
  };
  const ressemble = (s, l, i = 0, j = 0) => { for (; j < l.length; i++, j++) { if (l[j] === "%") { for (let k = i; k <= s.length; k++) if (ressemble(s, l, k, j + 1)) return true; return false; } if (i >= s.length || !l[j](s[i])) return false; } return i === s.length; };

  class Serveur extends Base {
    constructor(o) { super(o); Object.assign(this, { cadre: this.nouveau(), options: {}, dits: [], refuses: [], touchees: 0, essais: 0, niveau: 0, trans: null, erreur: null, identite: null, reveils: 0, tirage: 0, forcee: null }); for (const n of ["master", "model", "msdb", "tempdb"]) this.creerBase(n); }
    nouveau(plus) { return { vars: new Map(), identite: null, ...plus }; }
    creerBase(nom) { this.bases.set(nom, { objets: new Map() }); }
    base(nom = this.db) { return [...this.bases].filter(([n]) => bas(n) === bas(nom)).map(x => x[1])[0] || refus(911, nom); }
    objet(nom, db) { return this.base(db).objets.get(bas(nom)); }
    tables() { return [...this.base().objets.values()].filter(o => o.g === "TABLE"); }
    aSec(f) { const a = this.sec; this.sec = true; try { return f(); } finally { this.sec = a; } }          // sans une ligne : pour les noms et les types seulement
    trouver(n, env) { return aLaLigne(n.l, () => env ? super.trouver(n, env) : refus(n.q ? 4104 : 207, (n.q ? n.q + "." : "") + n.n)); }
    variable(n) {
      const s = { "@@rowcount": () => nb(this.touchees), "@@trancount": () => nb(this.trans ? this.trans.n : 0), "@@identity": () => this.identite, "@@error": () => nb(this.dernier) }[n.n];
      return s ? { type: n.n === "@@identity" ? dec(38, 0) : INT, v: s() } : n.n && n.n.startsWith("@@") ? inconnu(n.dit) : this.cadre.vars.get(n.n) || aLaLigne(n.l, () => refus(137, n.dit));
    }
    def(n) {                                                       // une fonction du langage, ou de la base
      if (n.perso) { const f = this.objet(n.perso[n.perso.length - 1]); if (!f || f.g !== "FUNCTION" || !f.type) aLaLigne(n.l, () => refus(4121, n.perso[0], n.perso.join("."))); if (n.args.length < f.params.length) avec({ ligne: n.l, e: 2 }, () => refus(313, n.perso.join("."))); if (n.args.length > f.params.length) avec({ ligne: n.l, arret: "avant" }, () => refus(8144, n.perso.join("."))); return f; }
      const f = Object.prototype.hasOwnProperty.call(FN, n.n) ? FN[n.n] : AILLEURS.has(n.n) ? inconnu(n.n) : aLaLigne(n.l, () => refus(195, n.ecrit)), [min, max] = arite(f[0]).map(k => k + (n.unite ? 1 : 0)), donnes = n.args.length + (n.unite ? 1 : 0);
      if (donnes < min || donnes > max) aLaLigne(n.l, () => min === max ? refus(174, n.dit, min) : refus(189, n.dit, min, max)); if (n.perdue) aLaLigne(n.l, () => refus(155, n.unite, n.dit)); return f;
    }

    /* Le type d'une valeur, connu avant de la calculer : 7 / 2 fait 3, parce que ce sont deux entiers. */
    typer(n, env) {
      const s = x => this.typer(x, env);
      switch (n.t) {
        case "lit": { const v = n.v; if (v === null) return RIEN; if (typeof v === "number") return DBL; if (typeof v === "string") return txt(Math.max(1, v.length), n.u); const p = String(v.v < 0n ? -v.v : v.v).length; return v.s ? dec(Math.max(p, v.s), v.s) : p > 10 || +v > 2147483647 ? dec(p, 0) : { ...INT, p }; }
        case "col": return this.trouver(n, env).col.type;
        case "var": return this.variable(n).type;
        case "cast": s(n.a); return n.type;
        case "cas": return [...n.cas.map(c => s(c[1])), s(n.sinon)].reduce(commun);
        case "sous": { const r = this.aSec(() => this.requete(n.q, env)); if (r.cols.length !== 1) refus(116); return r.cols[0].type; }
        case "op": {
          const a = s(n.a), b = s(n.b), o = n.o; if (!/^[-+*/%]$/.test(o)) return undefined; if (a.k === "rien" || b.k === "rien") return a.k === "rien" ? b : a;
          if (a.k === "txt" && b.k === "txt") return o === "+" ? txt(Math.min(8000, a.n + b.n), a.u || b.u) : refus(8117, a.nom, VERBES[o]);
          const d = [a, b].find(t => /date|moment/.test(t.k)); if (d) { const autre = d === a ? b : a; return d.nom === "datetime" && /int|dec|txt/.test(autre.k) ? d : /date|moment/.test(autre.k) || autre.k === "txt" ? refus(8117, d.nom, o === "+" ? "add" : VERBES[o]) : refus(206, ...(d === a ? [b.nom, a.nom] : [a.nom, b.nom])); }
          const t = commun(a, b); if (t.k === "bit") refus(8117, "bit", o === "+" ? "add" : VERBES[o]); if (t.k !== "dec") return t;
          const x = enDec(a, b), y = enDec(b, a), S = Math.max(x.s, y.s), avant = Math.max(x.p - x.s, y.p - y.s);
          if (o === "*") return rabote(x.p + y.p + 1, x.s + y.s); if (o === "/") { const e = Math.max(6, x.s + y.p + 1); return rabote(x.p - x.s + y.s + e, e); }
          return o === "%" ? dec(Math.min(x.p - x.s, y.p - y.s) + S, S) : avant + S + 1 <= 38 ? dec(avant + S + 1, S) : dec(38, Math.min(S, 38 - avant));
        }
        case "fn": {
          if (AGREGATS.has(n.n)) {
            if (n.n === "COUNT") return INT; if (!n.args.length) refus(174, n.dit, 1); const t = s(n.args[0]); if (n.n === "STRING_AGG") return txt(8000, t.u || t.k !== "txt"); if (/M/.test(n.n[0])) return t;
            if (/txt|bit|date|moment/.test(t.k)) refus(8117, t.nom, n.dit); return t.k === "dec" ? dec(38, n.n === "SUM" ? t.s : Math.max(6, t.s)) : t.k === "int" && t.nom !== "bigint" ? INT : t;
          }
          if (FENETRES.has(n.n)) return /^(LAG|LEAD|FIRST_VALUE|LAST_VALUE)$/.test(n.n) ? s(n.args[0]) : GRAND;
          const f = this.def(n), ts = n.args.map(x => x.t === "defaut" ? RIEN : s(x)); return n.perso ? f.type : typeof f[1] === "function" ? f[1](...ts) : f[1];
        }
      }
    }
    rapport(a, ta, b, tb) {                                        // -1, 0 ou 1 ; null, si l'une des deux manque
      if (a === null || b === null) return null; const num = t => RANG[t.k] > 1 && RANG[t.k] < 6;
      if (!(num(ta) && num(tb))) { const t = ta.k === "txt" && num(tb) ? tb : tb.k === "txt" && num(ta) ? ta : commun(ta, tb); if (t.k !== "txt") { if (num(t) && t.k === "dec") { a = ta.k === "txt" ? exact(a) || refus(8114, ta.nom, "numeric") : a; b = tb.k === "txt" ? exact(b) || refus(8114, tb.nom, "numeric") : b; } else { a = convertir(a, ta, t); b = convertir(b, tb, t); } } }
      return Math.sign(comparer(a, b));
    }
    compter(n, env) {
      const ta = this.typer(n.a, env), tb = this.typer(n.b, env), t = this.typer(n, env), o = n.o; let a = this.val(n.a, env), b = this.val(n.b, env); if (a === null || b === null) return null;
      if (t.k === "txt") return a + b;
      if (t.k === "moment") { const jours = /date|moment/.test(ta.k) ? b : a, d = jours === b ? a : b; return poser(lire(d) + (o === "-" ? -1 : 1) * jours * 864e5, t); }
      const k = commun(ta, tb), num = (v, x) => x.k === "txt" ? convertir(v, x, k.k === "txt" ? INT : k) : v; a = num(a, ta); b = num(b, tb); if (/[/%]/.test(o) && !+b) refus(8134);
      if (t.k === "dbl") return { "+": +a + +b, "-": a - b, "*": a * b, "/": a / b, "%": a % b }[o];
      if (t.k === "int") { const r = { "+": () => a.v + b.v, "-": () => a.v - b.v, "*": () => a.v * b.v, "/": () => a.v / b.v, "%": () => a.v % b.v }[o](), [min, max] = ENTIERS[t.nom]; if (r < min || r > max) refus(8115, "expression", t.nom); return new Dec(r); }
      if (o === "*") return new Dec(a.v * b.v, a.s + b.s).a(t.s);
      if (o === "/") { const e = t.s + b.s - a.s; return new Dec(a.v * 10n ** BigInt(Math.max(0, e)) / (b.v * 10n ** BigInt(Math.max(0, -e))), t.s); }      // une division coupe, elle n'arrondit pas
      const S = Math.max(a.s, b.s), x = a.a(S).v, y = b.a(S).v; return new Dec(o === "+" ? x + y : o === "-" ? x - y : x % y, S).a(t.s);
    }
    val(n, env) {
      const v = x => this.val(x, env), T = x => this.typer(x, env);
      switch (n.t) {
        case "var": return this.variable(n).v;
        case "op": {
          if (/^(AND|OR)$/.test(n.o)) return super.val(n, env); if (/^[-+*/%]$/.test(n.o)) return this.compter(n, env);
          const c = this.rapport(v(n.a), T(n.a), v(n.b), T(n.b)); return c === null ? null : bool({ "=": c === 0, "<>": c !== 0, "<": c < 0, ">": c > 0, "<=": c <= 0, ">=": c >= 0 }[n.o]);
        }
        case "like": { const a = v(n.a), b = v(n.b); return a === null || b === null ? null : bool(ressemble(enTexte(a, T(n.a)), motif(enTexte(b, T(n.b)), n.ech)) !== n.non); }
        case "dans": {
          const a = v(n.a), ta = T(n.a); let l; if (n.q) { const r = this.requete(n.q, env); if (r.cols.length !== 1) refus(116); l = r.lignes.map(x => [x[0], r.cols[0].type]); } else l = n.l.map(x => [v(x), T(x)]);
          const r = l.map(([x, t]) => this.rapport(a, ta, x, t)); return r.includes(0) ? bool(!n.non) : r.includes(null) ? null : bool(n.non);
        }
        case "tous": { const a = v(n.a), ta = T(n.a), q = this.requete(n.q, env), r = q.lignes.map(l => { const c = this.rapport(a, ta, l[0], q.cols[0].type); return c === null ? null : { "=": c === 0, "<>": c !== 0, "<": c < 0, ">": c > 0, "<=": c <= 0, ">=": c >= 0 }[n.o]; }); return n.tous ? r.includes(false) ? zero : r.includes(null) ? null : un : r.includes(true) ? un : r.includes(null) ? null : zero; }
        case "cas": { const x = n.sur ? v(n.sur) : null, tx = n.sur && T(n.sur), c = n.cas.find(([si]) => n.sur ? this.rapport(x, tx, v(si), T(si)) === 0 : vrai(v(si))), e = c ? c[1] : n.sinon; return convertir(v(e), T(e), T(n)); }
        case "cast": { try { const x = v(n.a), de = T(n.a), style = n.style ? +v(n.style) : 0; return x !== null && style ? this.styler(x, de, n.type, style) : convertir(x, de, n.type); } catch (x) { if (n.doux && x instanceof Refus && /^(220|24[125]|811[45])$/.test(x.n)) return null; throw x; } }
      }
      return super.val(n, env);
    }
    styler(v, de, vers, style) {
      if (vers.k === "txt" && /date|moment/.test(de.k)) {
        const d = new Date(lire(v)), [a, m, j] = [d.getUTCFullYear(), cale(d.getUTCMonth() + 1), cale(d.getUTCDate())], iso = poser(+d, { s: 3 }), F = { 23: a + "-" + m + "-" + j, 101: m + "/" + j + "/" + a, 102: a + "." + m + "." + j, 103: j + "/" + m + "/" + a, 104: j + "." + m + "." + a, 105: j + "-" + m + "-" + a, 106: j + " " + MOIS[d.getUTCMonth()].slice(0, 3) + " " + a, 108: iso.slice(11, 19), 111: a + "/" + m + "/" + j, 112: a + m + j, 120: iso.slice(0, 19), 121: iso, 126: iso.replace(" ", "T") };
        return (style in F ? F[style] : inconnu("le style " + style + " de CONVERT")).slice(0, vers.n);
      }
      if (de.k === "txt" && /date|moment/.test(vers.k)) { const m = /^\s*(\d\d?)[/.-](\d\d?)[/.-](\d{4})\s*$/.exec(v); if (!/^10[1345]$/.test(style)) inconnu("le style " + style + " de CONVERT"); const t = m ? lire(m[3] + "-" + (style === 101 ? m[1] + "-" + m[2] : m[2] + "-" + m[1])) : NaN; return isNaN(t) ? refus(241) : poser(t, vers); }
      return convertir(v, de, vers);
    }
    appeler(n, env) {
      if (n.over || AGREGATS.has(n.n)) return super.appeler(n, env);
      const f = this.def(n); if (n.perso) return this.invoquer(f, n.args.map(x => x.t === "defaut" ? x : [this.val(x, env), this.typer(x, env)]));
      const l = n.args.map(x => [this.val(x, env), this.typer(x, env)]), t = typeof f[1] === "function" ? f[1](...l.map(x => x[1])) : f[1]; if (f[0][0] === "*") return f[2](this, l, t);
      if (l.some(x => x[0] === null)) return null; const sortes = f[0].replace(/\?/g, "");
      const a = l.map(([v, de], i) => { const g = sortes[i]; return g === "t" ? convertir(v, de, txt(8000, true)) : g === "i" ? convertir(v, de, INT) : g === "d" ? new Date(lire(convertir(v, de, DATETIME2))) : de.k === "txt" ? convertir(v, de, DBL) : v; });
      return n.unite ? f[2](this, ...a, t, n.unite) : f[2](this, ...a, ...(/^(SIGN|POWER)$/.test(n.n) ? [t] : []));
    }
    agreger(n, envs) {
      if (n.etoile) return nb(envs.length); if (n.ordre) envs = this.trier(envs, n.ordre);
      let l = envs.map(e => this.val(n.args[0], e)).filter(v => v !== null); if (n.distinct) l = uniques(l, v => cles([v])); if (n.n === "COUNT") return nb(l.length); if (!l.length) return null;
      const de = this.typer(n.args[0], envs[0]), t = this.typer(n, envs[0]); if (n.n === "STRING_AGG") return l.map(v => enTexte(v, de)).join(this.val(n.args[1], envs[0]));
      if (/^M/.test(n.n)) return l.reduce((a, b) => comparer(b, a) * (n.n === "MIN" ? 1 : -1) < 0 ? b : a);
      if (t.k === "dbl") { const s = l.reduce((a, b) => a + +b, 0); return n.n === "SUM" ? s : s / l.length; }
      const s = new Dec(l.reduce((a, b) => a + b.v, 0n), l[0].s); if (t.k === "int" && (s.v < ENTIERS[t.nom][0] || s.v > ENTIERS[t.nom][1])) refus(8115, "expression", t.nom);
      return n.n === "SUM" ? s : new Dec(s.v * 10n ** BigInt(t.k === "int" ? 0 : t.s - s.s) / BigInt(l.length), t.k === "int" ? 0 : t.s);
    }

    /* ---------- 6. interroger ---------- */
    controler(n, env) {
      chercher(n, x => { if (x.t === "col") this.trouver(x, env); else if (x.t === "var") this.variable(x); else if (x.t === "fn" && !AGREGATS.has(x.n) && !FENETRES.has(x.n)) this.def(x); else if (x.q && typeof x.q === "object" && x.t !== "requete") { const r = this.aSec(() => this.requete(x.q, env)); if (/^(sous|dans|tous)$/.test(x.t) && r.cols.length !== 1) refus(116); if (x.a) this.controler(x.a, env); } return false; });
    }
    relation(f, env) {
      const n = bas(f.nom); if (!f.args && !f.db) { for (let e = env; e; e = e.haut) if (e.ctes && n in e.ctes) return e.ctes[n](); if (this.cadre.pseudo && n in this.cadre.pseudo) { const p = this.cadre.pseudo[n]; return this.sec ? { ...p, lignes: [] } : p; } }
      const o = this.objet(f.nom, f.db); if (!o || !(o.g === "TABLE" || o.g === "VIEW" || (o.g === "FUNCTION" && o.q)) || (f.args && o.g !== "FUNCTION")) avec({ ligne: f.l, e: f.args && o ? 224 : 1 }, () => refus(208, f.dit || f.nom)); if (o.g === "FUNCTION" && !f.args) aLaLigne(f.l, () => refus(216, f.dit));
      if (o.g === "TABLE") return this.sec ? { ...o, lignes: [] } : o;
      if (o.g === "FUNCTION" && f.args.length < o.params.length) aLaLigne(f.l, () => refus(313, f.dit)); const vars = new Map((o.params || []).map((p, i) => [p.nom, { type: p.type, v: f.args[i] && f.args[i].t !== "defaut" ? convertir(this.val(f.args[i], env), this.typer(f.args[i], env), p.type) : p.def ? this.val(p.def, null) : null }])), r = this.entrer({ vars }, () => this.requete(o.q, null));
      return { cols: r.cols.map((c, i) => ({ ...c, nom: o.cols ? o.cols[i] : c.nom })), lignes: r.lignes };
    }
    requete(q, env) {
      for (const c of q.ctes || []) if (!c.cols) this.nommees(c.q, c.nom); return super.requete(q, env);
    }
    nommees(q, nom) { let c = q.corps; while (c && c.t === "ens") c = c.a; const k = c && c.items ? c.items.findIndex(x => !x.etoile && !x.nom) : -1; if (k >= 0) refus(8155, k + 1, nom); const d = c && c.items ? c.items.find((x, i) => x.nom && c.items.findIndex(y => bas(y.nom || "") === bas(x.nom)) < i) : null; if (d) refus(8156, d.nom, nom); }
    source(f, env) {
      if (f.t === "derivee" && !f.cols) this.nommees(f.q, f.alias); if (f.g !== "FULL") return super.source(f, env); const g = super.source({ ...f, g: "LEFT" }, env), d = super.source({ ...f, g: "RIGHT" }, env), k = super.source(f.a, env).sc.length;
      return { ...g, lignes: [...g.lignes, ...d.lignes.filter(l => l.slice(0, k).every(x => x.every(v => v === null)))] };
    }
    ensemble(c, env) {
      if (c.t !== "ens") return this.requete(c, env); const A = this.ensemble(c.a, env), B = this.ensemble(c.b, env); if (A.cols.length !== B.cols.length) refus(205);
      const cols = A.cols.map((x, i) => ({ nom: x.nom, type: commun(x.type, B.cols[i].type) })), [a, b] = [A, B].map(R => R.lignes.map(l => l.map((v, i) => convertir(v, R.cols[i].type, cols[i].type)))); let l;
      if (c.o === "UNION") l = [...a, ...b]; else { const la = new Set(b.map(cles)); l = a.filter(x => la.has(cles(x)) === (c.o === "INTERSECT")); if (c.tout) inconnu(c.o + " ALL"); }
      return { cols, lignes: c.tout ? l : uniques(l, cles) };
    }
    coeur(q, haut, ordre = []) {
      if (q.items.some(x => x.pose) && !q.items.every(x => x.pose)) refus(141); const S = q.de ? this.source(q.de, haut) : { sc: [], lignes: [[]] }, sc = S.sc, rien = { sc, l: vide(sc), haut }, fenetres = e => e ? chercher(e, n => n.t === "fn" && n.over) : [];
      const id = n => JSON.stringify(n, (k, v) => /^(l|dit|ecrit)$/.test(k) ? undefined : v && v.t === "col" ? (x => x.e === rien ? x.i + "." + x.k : "↑" + bas(v.n))(this.trouver(v, rien)) : v);      // j.titre et titre, c'est la même colonne
      if (q.ou) { for (const [l, n] of [[chercher(q.ou, agrege), 147], [fenetres(q.ou).map(f => f.over), 4108]]) if (l.length) aLaLigne(l[0].l, () => refus(n)); this.controler(q.ou, rien); }
      const items = q.items.flatMap(x => {
        if (!x.etoile) return [x]; if (!q.de) refus(263); const vus = sc.filter(s => !x.q || bas(s.alias) === bas(x.q)); if (!vus.length) aLaLigne(x.l, () => refus(107, x.q));
        return vus.flatMap(s => s.cols.map(c => ({ e: { t: "col", q: s.alias, n: c.nom }, nom: c.nom })));
      });
      const groupes = q.groupe && q.groupe.map(g => { if (chercher(g, agrege).length) refus(144); this.controler(g, rien); if (!chercher(g, x => x.t === "col").length) refus(164); return g; });
      items.forEach(x => { if (x.pose) this.variable(x.pose); this.controler(x.e, rien); }); if (q.ayant) this.controler(q.ayant, rien);
      const types = items.map(x => this.typer(x.e, rien)), tri = ordre.map(o => {
        if (o.e.t === "lit" && o.e.v instanceof Dec) return { ...o, e: (items[+o.e.v - 1] || refus(108, o.e.v)).e };
        const nommee = o.e.t === "col" && !o.e.q && items.find(y => y.nom && bas(y.nom) === bas(o.e.n)); if (nommee) return { ...o, e: nommee.e };
        this.controler(o.e, rien); this.typer(o.e, rien); const x = items.find(y => id(y.e) === id(o.e)); if (!x && q.distinct) refus(145); return x ? { ...o, e: x.e } : o;
      });
      let envs = S.lignes.map(l => ({ sc, l, haut })); if (q.ou) envs = envs.filter(e => vrai(this.val(q.ou, e)));
      if (groupes || [...items.map(x => x.e), q.ayant, ...tri.map(o => o.e)].some(e => e && chercher(e, agrege).length)) {
        const G = (groupes || []).map(id), libre = n => G.includes(id(n)) || agrege(n) ? null : n.t === "col" ? this.trouver(n, rien).e === rien ? n : null : enfants(n).map(libre).find(Boolean) || null;
        const exiger = (e, code) => { const n = libre(e); if (n) { const x = this.trouver(n, rien); aLaLigne(n.l || q.l, () => refus(code, ((sc[x.i].r || {}).nom || sc[x.i].alias) + "." + x.col.nom)); } };
        items.forEach(x => exiger(x.e, 8120)); if (q.ayant) exiger(q.ayant, 8121); tri.forEach(o => exiger(o.e, 8127));
        const g = new Map(); if (groupes) for (const e of envs) { const k = cles(groupes.map(x => this.val(x, e))); if (!g.has(k)) g.set(k, []); g.get(k).push(e); } else g.set("", envs);
        envs = [...g.values()].map(l => ({ sc, l: l.length ? l[0].l : rien.l, haut, groupe: l }));
      }
      if (q.ayant) envs = envs.filter(e => vrai(this.val(q.ayant, e)));
      const fen = [...items.map(x => x.e), ...tri.map(o => o.e)].flatMap(fenetres); if (fen.length) { envs.forEach(e => { e.fen = new Map(); }); new Set(fen).forEach(n => this.fenetrer(n, envs, {})); }
      const cols = items.map((x, i) => ({ nom: x.nom, type: types[i], nul: true })); if (this.sec) envs = [];
      if (items.some(x => x.pose)) {                               // SELECT @x = …, une fois par ligne
        if (tri.length) envs = this.trier(envs, tri); if (q.top) envs = envs.slice(0, +this.val(q.top, haut));
        envs.forEach(e => items.forEach((x, i) => { const v = this.variable(x.pose); v.v = convertir(this.val(x.e, e), types[i], v.type); })); return { cols: [], lignes: [], pose: true, n: envs.length };
      }
      let lignes = envs.map(e => ({ e, v: items.map(x => this.val(x.e, e)) })); if (q.distinct) lignes = uniques(lignes, x => cles(x.v));
      const cle = (o, x) => { const i = items.findIndex(y => y.e === o.e); return i >= 0 ? x.v[i] : this.val(o.e, x.e); }; if (tri.length) lignes = this.trier(lignes, tri, cle);
      if (q.top) {
        if (q.egaux && !tri.length) refus(1062); let n = +this.val(q.top, haut); if (q.cent) n = Math.ceil(lignes.length * n / 100); const k = x => cles(tri.map(o => cle(o, x)));
        if (q.egaux) while (n && n < lignes.length && k(lignes[n]) === k(lignes[n - 1])) n++; lignes = lignes.slice(0, n);
      }
      return { cols, lignes: lignes.map(x => x.v) };
    }

    /* ---------- 7. les tables ---------- */
    table(nom, db, l) { const t = this.objet(nom, db); if (t && t.g === "VIEW") inconnu("écrire à travers une vue"); return t && t.g === "TABLE" ? t : aLaLigne(l, () => refus(208, nom)); }
    hasard(n) { let s = ""; while (s.length < n) s += (++this.tirage * 2654435761 >>> 0).toString(16).toUpperCase().padStart(8, "0"); return s.slice(0, n); }
    /* Un nom que SQL Server invente quand on n'en donne pas : illisible, et différent à chaque fois. */
    nommer(p, t, col) { const cle = /^[PU]/.test(p), T = t.nom.slice(0, cle ? 8 : 9); return p + "__" + T + (col && !cle ? "__" + col.slice(0, 14 - T.length) : "") + "__" + this.hasard(cle ? 16 : 8); }
    pris(nom) { return this.objet(nom) || this.tables().some(t => [...t.cles.filter(c => c.regle), ...t.fks, ...t.checks, ...t.cols.map(c => c.def || {})].some(c => c.nom && bas(c.nom) === bas(nom))); }
    avec1750(f, e = 1) { try { return f(); } catch (x) { if (x instanceof Refus && x.n && x.n !== 547) x.suite = [1750, "Could not create constraint or index. See previous errors.", e]; throw x; } }
    place(t, nom, dire = n => refus(207, n)) { const k = t.cols.findIndex(c => bas(c.nom) === bas(nom)); return k < 0 ? dire(nom) : k; }
    poserCol(t, c, verbe) {
      if (t.cols.some(x => bas(x.nom) === bas(c.nom))) avec({ e: verbe === "ALTER TABLE" ? 4 : 3 }, () => refus(2705, c.nom, t.nom)); if (c.auto && t.cols.some(x => x.auto)) refus(2744, t.nom);
      const x = { ...c, nul: c.auto ? false : c.nul !== false, dite: c.nul }; if (c.def) { x.def = { e: c.def.e, nom: c.def.nom || this.nommer("DF", t, c.nom) }; this.controler(c.def.e, null); } if (c.auto) t.suivant = c.auto[0]; t.cols.push(x); return x;
    }
    poserRegle(t, r, verbe) {
      if (r.nom && this.pris(r.nom)) this.avec1750(() => avec({ e: 5 }, () => refus(2714, r.nom))); const k = n => this.place(t, n);
      if (r.g === "pk" || r.g === "uni") {
        const pk = r.g === "pk"; if (pk && t.cles.some(c => c.pk)) { if (verbe === "ALTER TABLE") this.avec1750(() => refus(1779, t.nom), 0); refus(8110, t.nom); } const cols = r.cols.map(n => this.place(t, n, x => this.avec1750(() => refus(1911, x))));
        if (pk) cols.forEach(i => { if (t.cols[i].dite === true || (verbe === "ALTER TABLE" && t.cols[i].nul)) this.avec1750(() => refus(8111, t.nom), 0); t.cols[i].nul = false; });
        const c = { nom: r.nom || this.nommer(pk ? "PK" : "UQ", t), cols, pk, unique: true, regle: true, groupe: r.groupe ? r.groupe === "CLUSTERED" : pk && !t.cles.some(x => x.groupe) }; this.avec1750(() => this.poserCle(t, c));
      } else if (r.g === "check") {
        const c = { nom: r.nom || this.nommer("CK", t, r.sur), e: r.e, cols: [...new Set(chercher(r.e, x => x.t === "col").map(x => t.cols[k(x.n)].nom))] }; this.controler(r.e, { sc: [{ alias: t.nom, cols: t.cols }], l: [t.cols.map(() => null)] }); t.lignes.forEach(l => this.respecter(t, l, [c], verbe)); t.checks.push(c);
      } else if (r.g === "def") { const c = t.cols[k(r.col)]; if (c.def) inconnu("deux DEFAULT sur la même colonne"); c.def = { nom: r.nom || this.nommer("DF", t, r.col), e: r.e }; }
      else {
        const nom = r.nom || this.nommer("FK", t, r.cols[0]), R = bas(r.ref.nom) === bas(t.nom) ? t : this.objet(r.ref.nom); this.avec1750(() => {
          if (!R || R.g !== "TABLE") refus(1767, nom, r.ref.dit); const cols = r.cols.map(n => this.place(t, n, x => refus(1769, nom, x, t.nom))), cle = R.cles.find(c => c.pk), refs = r.refs ? r.refs.map(n => this.place(R, n, x => refus(1770, nom, x, r.ref.dit))) : cle ? cle.cols : refus(1773, nom, r.ref.dit);
          if (!R.cles.some(c => c.unique && c.cols.length === refs.length && c.cols.every(x => refs.includes(x)))) refus(1776, r.ref.dit, nom);
          cols.forEach((i, x) => { const a = t.cols[i].type, b = R.cols[refs[x]].type; if (a.nom !== b.nom || a.n !== b.n || a.p !== b.p || a.s !== b.s) refus(1778, R.nom + "." + R.cols[refs[x]].nom, t.nom + "." + t.cols[i].nom, nom); });
          if (R === t && (r.suppr || r.maj)) refus(1785, nom, t.nom); const f = { nom, cols, ref: R.nom, refs, suppr: r.suppr || "", maj: r.maj || "" }; t.lignes.forEach(l => this.rattacher(t, l, [f], verbe)); t.fks.push(f);
        });
      }
    }
    poserCle(t, c) {
      const deja = t.cles.find(x => x.groupe); if (c.groupe && deja) refus(1902, t.nom, deja.nom); const vus = new Set();
      if (c.unique) for (const l of t.lignes) { const v = cles(c.cols.map(k => l[k])); if (vus.has(v)) try { refus(1505, "dbo." + t.nom, c.nom, this.direCle(c, l)); } catch (x) { x.termine = true; throw x; } vus.add(v); } t.cles.push(c); this.ranger(t);
    }
    direCle(c, l) { return c.cols.map(k => l[k] === null ? "<NULL>" : String(l[k])).join(", "); }
    ranger(t) { const c = t.cles.find(x => x.groupe); if (c) t.lignes = this.trier(t.lignes, c.cols.map(k => ({ k })), (o, l) => l[o.k]); }
    creerTable(o) {
      if (this.pris(o.nom)) refus(2714, o.nom); const t = { g: "TABLE", nom: o.nom, cols: [], cles: [], fks: [], checks: [], decls: [], lignes: [], suivant: 1 }, objets = this.base(o.db).objets;
      o.cols.forEach(c => this.poserCol(t, c)); objets.set(bas(o.nom), t); const rang = { pk: 0, uni: 1, check: 2, fk: 3, def: 4 };
      try { [...o.regles].sort((a, b) => rang[a.g] - rang[b.g]).forEach(r => this.poserRegle(t, r, "CREATE TABLE")); } catch (x) { objets.delete(bas(o.nom)); throw x; }
    }
    alter(o) {
      const t = this.objet(o.nom, o.db); if (!t || t.g !== "TABLE") refus(4902, o.dit);
      for (const x of o.quoi) {
        if (x.a === "ajoute") {
          for (const c of x.cols) { if (t.cols.some(y => bas(y.nom) === bas(c.nom))) avec({ e: 4 }, () => refus(2705, c.nom, t.nom)); if (t.lignes.length && c.nul === false && !c.def && !c.auto) refus(4901, c.nom, t.nom); const n = this.poserCol(t, c, "ALTER TABLE"), v = c.def && !n.nul ? convertir(this.val(c.def.e, null), this.typer(c.def.e, null), c.type) : null; t.lignes = t.lignes.map(l => [...l, c.auto ? nb((t.suivant += c.auto[1]) - c.auto[1]) : v]); }
          x.regles.forEach(r => this.poserRegle(t, r, "ALTER TABLE"));
        } else if (x.a === "sansRegle") {
          const l = [t.cles, t.fks, t.checks].find(l => l.some(c => bas(c.nom) === bas(x.nom) && (l !== t.cles || c.regle))), d = t.cols.find(c => c.def && bas(c.def.nom) === bas(x.nom)); if (!l && !d) { if (x.si) continue; const suite = [3727, "Could not drop constraint. See previous errors."]; try { refus(3728, x.nom); } catch (y) { y.suite = suite; throw y; } }
          if (d) d.def = null; else { const c = l.find(c => bas(c.nom) === bas(x.nom)); if (l === t.cles && this.tables().some(T => T.fks.some(f => bas(f.ref) === bas(t.nom) && cles(f.refs.map(String)) === cles(c.cols.map(String))))) inconnu("retirer une clé que d'autres tables utilisent"); l.splice(l.indexOf(c), 1); }
        } else {
          const k = this.place(t, x.nom, n => refus(4924, x.a === "change" ? "ALTER" : "DROP", n, t.nom)), c = t.cols[k], verbe = x.a === "change" ? "ALTER" : "DROP";
          const gene = [...(c.def && (x.a === "sansCol" || x.type.nom !== c.type.nom) ? [["object", c.def.nom]] : []), ...t.checks.filter(y => y.cols.includes(c.nom)).map(y => ["object", y.nom]), ...t.fks.filter(f => f.cols.includes(k)).map(y => ["object", y.nom]), ...t.cles.filter(y => y.cols.includes(k)).map(y => [y.regle ? "object" : "index", y.nom])];
          if (gene.length && !(x.a === "change" && x.type.nom === c.type.nom && !(t.cles.some(y => y.cols.includes(k)) && (c.type.k !== "txt" || x.type.n < c.type.n || t.cles.some(y => y.pk && y.cols.includes(k)))))) { const l = gene.length > 1 ? inconnu("retirer une colonne dont plusieurs objets dépendent") : gene[0]; try { refus(5074, l[0], l[1], c.nom); } catch (y) { y.suite = [4922, "ALTER TABLE " + verbe + " COLUMN " + c.nom + " failed because one or more objects access this column."]; throw y; } }
          if (x.a === "change") { const neuve = { ...c, type: x.type, nul: x.nul }; try { t.lignes = t.lignes.map(l => l.map((v, i) => i === k ? this.entrerDans(t, neuve, v, c.type, "UPDATE") : v)); } catch (y) { if (y instanceof Refus) { y.termine = true; if (y.n === 2628) y.message = y.message.replace(/'[^']*'\.$/, "''."); } throw y; } t.cols[k] = neuve; }
          else { if (t.cols.length === 1) inconnu("retirer la dernière colonne"); t.cols.splice(k, 1); t.lignes = t.lignes.map(l => l.filter((v, i) => i !== k)); const p = i => i > k ? i - 1 : i; t.cles.forEach(y => { y.cols = y.cols.map(p); }); t.fks.forEach(f => { f.cols = f.cols.map(p); }); this.tables().forEach(T => T.fks.forEach(f => { if (bas(f.ref) === bas(t.nom)) f.refs = f.refs.map(p); })); }
        }
      }
    }
    drop(o) {                                                      // chaque nom à son tour : un refus n'arrête pas les suivants
      if (o.noms.length > 1) { for (const n of o.noms) try { this.drop({ ...o, noms: [n] }); } catch (x) { if (!(x instanceof Refus) || !x.n || this.essais || this.reveils) throw x; x.ligne = o.l; x.proc = this.cadre.proc; this.noter(x); } return; }
      if (o.g === "DATABASE") { for (const { nom } of o.noms) { const b = [...this.bases.keys()].find(n => bas(n) === bas(nom)); if (b) this.bases.delete(b); else if (!o.si) avec({ e: 1 }, () => refus(3701, "database", nom)); } return; }
      for (const c of o.noms) {
        const x = this.objet(c.nom, c.db); if (x && x.g !== o.g) refus(3705, o.g, c.nom, c.nom, bas(x.g), x.g); if (!x) { if (o.si) continue; refus(3701, bas(o.g), c.dit); }
        if (o.g === "TABLE" && this.tables().some(t => t !== x && t.fks.some(f => bas(f.ref) === bas(x.nom)))) refus(3726, c.dit); if (o.g === "TRIGGER") this.tables().forEach(t => { t.decls = t.decls.filter(d => d !== x); });
        this.base(c.db).objets.delete(bas(x.nom)); if (o.g === "TABLE") x.decls.forEach(d => this.base(c.db).objets.delete(bas(d.nom)));
      }
    }
    index(o) {
      const t = this.objet(o.nom, o.db); if (!t || t.g !== "TABLE") refus(1088, o.dit); if (t.cles.some(c => bas(c.nom) === bas(o.index))) refus(1913, o.index, o.dit);
      this.poserCle(t, { nom: o.index, cols: o.cols.map(n => this.place(t, n, x => refus(1911, x))), unique: o.unique, groupe: o.groupe === "CLUSTERED" });
    }

    /* ---------- 8. écrire ---------- */
    chemin(t) { return this.db + ".dbo." + t.nom; }
    /* Une valeur, dans sa colonne : trop longue, elle est refusée ; trop précise, arrondie. */
    entrerDans(t, c, v, de, verbe) {
      if (v === null) return c.nul ? null : refus(515, c.nom, this.chemin(t), verbe);
      if (c.type.k === "txt") { const s = c.type.u ? enTexte(v, de) : latin(enTexte(v, de)); if (sansFin(s).length > c.type.n) refus(2628, this.chemin(t), c.nom, s.slice(0, c.type.n)); }
      return convertir(v, de, c.type);
    }
    vue(t, l) { return { sc: [{ alias: t.nom, cols: t.cols }], l: [l] }; }
    respecter(t, l, checks, verbe) { for (const c of checks) { const v = this.val(c.e, this.vue(t, l)); if (v !== null && !vrai(v)) refus(547, verbe, "CHECK", c.nom, this.db, "dbo." + t.nom, c.cols.length === 1 ? ", column '" + c.cols[0] + "'" : ""); } }
    rattacher(t, l, fks, verbe) { for (const f of fks) { const v = f.cols.map(k => l[k]); if (v.includes(null)) continue; const R = this.objet(f.ref); if (![...R.lignes, ...(R === t ? [l] : [])].some(r => f.refs.every((k, i) => comparer(r[k], v[i]) === 0))) refus(547, verbe, f.cols.length && R === t ? "FOREIGN KEY SAME TABLE" : "FOREIGN KEY", f.nom, this.db, "dbo." + R.nom, f.refs.length === 1 ? ", column '" + R.cols[f.refs[0]].nom + "'" : ""); } }
    uniques(t) { for (const c of t.cles.filter(x => x.unique)) { const vus = new Set(); for (const l of t.lignes) { const v = cles(c.cols.map(k => l[k])); if (vus.has(v)) c.regle ? refus(2627, c.pk ? "PRIMARY KEY" : "UNIQUE KEY", c.nom, "dbo." + t.nom, this.direCle(c, l)) : refus(2601, "dbo." + t.nom, c.nom, this.direCle(c, l)); vus.add(v); } } }
    photo() { const l = this.tables().map(t => [t, t.lignes]); return () => l.forEach(([t, x]) => { t.lignes = x; }); }
    /* Un ordre passe en entier, ou pas du tout. S'il réveille un déclencheur, celui-ci travaille dans la même transaction. */
    atomique(f) {
      if (this.trans && this.trans.perdue) refus(3930); const revenir = this.photo(), seul = !this.trans; if (seul) this.trans = { n: 1, revenir, seule: true };
      try { const r = f(); if (seul) this.trans = null; return r; } catch (x) { if (x.annule && this.trans && !seul && !this.essais) this.annuler(); else if (this.trans) { revenir(); if (x.annule && !seul) this.trans.perdue = true; } if (seul) this.trans = null; if (x instanceof Refus) { if (!/^(544|8101|8672)$/.test(x.n) && !x.arret && !this.options.XACT_ABORT) x.termine = true; if (this.essais && x.n) this.compte(0); } throw x; }
    }
    /* Ce qui change, d'un seul coup : des paires [avant, après] ; null, quand la ligne n'existait pas ou n'existe plus. */
    changer(t, paires, verbe) {
      const ancienne = t.lignes, morts = new Map(paires.filter(p => p[0]).map(p => [p[0], p[1]])); t.lignes = [...t.lignes.flatMap(l => morts.has(l) ? morts.get(l) ? [morts.get(l)] : [] : [l]), ...paires.filter(p => !p[0]).map(p => p[1])];
      try { this.uniques(t); paires.forEach(([, l]) => { if (l) this.respecter(t, l, t.checks, verbe); }); paires.forEach(([, l]) => { if (l) this.rattacher(t, l, t.fks, verbe); }); this.lacher(t, paires, verbe); this.ranger(t); } catch (x) { t.lignes = ancienne; throw x; }
    }
    lacher(t, paires, verbe) {                                     // les lignes d'ailleurs qui pointaient vers celles qui partent, ou qui changent de numéro
      for (const T of this.tables()) for (const f of T.fks.filter(f => bas(f.ref) === bas(t.nom))) {
        const partis = paires.filter(([a, b]) => a && (!b || f.refs.some(k => comparer(a[k], b[k]) !== 0))); if (!partis.length) continue; const suite = [];
        for (const l of T.lignes) { const p = partis.find(([a]) => f.cols.every((k, i) => l[k] !== null && comparer(l[k], a[f.refs[i]]) === 0)); if (!p || t.lignes.some(r => f.refs.every((k, i) => comparer(r[k], l[f.cols[i]]) === 0))) continue; const geste = p[1] ? f.maj : f.suppr;
          if (!geste) refus(547, verbe, T === t ? "SAME TABLE REFERENCE" : "REFERENCE", f.nom, this.db, "dbo." + T.nom, f.cols.length === 1 ? ", column '" + T.cols[f.cols[0]].nom + "'" : "");
          suite.push([l, geste === "CASCADE" && !p[1] ? null : l.map((v, k) => { const i = f.cols.indexOf(k); return i < 0 ? v : geste === "CASCADE" ? p[1][f.refs[i]] : geste === "DEFAULT" && T.cols[k].def ? this.val(T.cols[k].def.e, null) : null; })]); }
        if (suite.length) this.changer(T, suite, verbe);
      }
    }
    declencher(t, quoi, paires) {
      const d = quand => t.decls.filter(x => x.actif && x.quand === quand && x.quoi.includes(quoi) && this.cadre.soi !== x), pseudo = { inserted: { cols: t.cols, lignes: paires.map(p => p[1]).filter(Boolean) }, deleted: { cols: t.cols, lignes: paires.map(p => p[0]).filter(Boolean) } };
      return { remplace: d("INSTEAD").length > 0 && !(this.cadre.pseudo && this.cadre.sur === t && this.cadre.quand === "INSTEAD"), jouer: quand => { for (const x of d(quand)) { const n = this.touchees; try { this.reveils++; this.entrer({ proc: x.nom, pseudo, sur: t, quand, soi: x }, () => { this.lier(x.corps); return this.suite(x.corps); }); } catch (e) { if (e instanceof Refus) { e.annule = true; if (!this.essais) e.arret = "lot"; } throw e; } finally { this.reveils--; } this.touchees = n; if (!this.trans) refus(3609); } } };
    }
    sortie(t, o, l) {                                              // OUTPUT : une petite requête sur les lignes d'avant et d'après
      const nul = t.cols.map(() => null), sc = [{ alias: "inserted", cols: t.cols }, { alias: "deleted", cols: t.cols }, { alias: "$", cols: [{ nom: "$action", type: txt(10, true) }] }], rien = { sc, l: [nul, nul, [null]] };
      const items = o.rend.flatMap(x => x.etoile ? sc.filter(s => bas(s.alias) === bas(x.q || "")).flatMap(s => s.cols.map(c => ({ e: { t: "col", q: s.alias, n: c.nom }, nom: c.nom }))) : [x]); items.forEach(x => { const c = chercher(x.e, n => n.t === "col" && !n.q && n.n !== "$action")[0]; if (c) aLaLigne(c.l, () => refus(207, c.n)); this.controler(x.e, rien); });
      if (t.decls.some(d => d.actif)) refus(334, o.dit); const cols = items.map(x => ({ nom: x.nom, type: this.typer(x.e, rien) })); return { cols, lignes: l.map(([a, b, quoi]) => items.map(x => this.val(x.e, { sc, l: [b || nul, a || nul, [quoi]] }))) };
    }
    neuve(t, cols, vals, force) {                                  // une ligne à ajouter : ce qu'on donne, les valeurs par défaut, le numéro automatique
      const l = t.cols.map((c, k) => { const i = cols.indexOf(k), d = i < 0 || vals[i].defaut; if (c.auto && !(force && !d)) return null; const [v, de] = !d ? vals[i] : c.def ? [this.val(c.def.e, null), this.typer(c.def.e, null)] : [null, RIEN]; return v === null ? null : this.entrerDans(t, c, v, de, "INSERT"); });
      t.cols.forEach((c, k) => { if (l[k] === null && !c.nul && !c.auto) refus(515, c.nom, this.chemin(t), "INSERT"); });
      const k = t.cols.findIndex(c => c.auto); if (k >= 0) { if (l[k] === null) { l[k] = nb(t.suivant); t.suivant += t.cols[k].auto[1]; } else if (+l[k] >= t.suivant) t.suivant = +l[k] + t.cols[k].auto[1]; this.numero = l[k]; } return l;
    }
    colonnes(t, noms, l) {                                         // les colonnes nommées par un INSERT ; sans liste, toutes sauf la numérotée
      const vues = noms ? noms.map(n => aLaLigne(l, () => this.place(t, n))) : t.cols.map((c, k) => k).filter(k => !t.cols[k].auto), d = vues.find((k, i) => vues.indexOf(k) < i); if (d !== undefined) refus(264, t.cols[d].nom); return vues;
    }
    insert(o) {
      const t = this.table(o.nom, o.db, o.l), force = this.forcee === t.nom, auto = t.cols.findIndex(c => c.auto), cols = this.colonnes(t, o.cols, o.l), env = null; let l;
      if (o.q) { const r = this.requete(o.q, env); if (r.cols.length !== cols.length) o.cols ? refus(r.cols.length < cols.length ? 120 : 121) : refus(213); l = r.lignes.map(x => x.map((v, i) => [v, r.cols[i].type])); }
      else {
        const n = o.valeurs[0].length; if (o.valeurs.some(v => v.length !== n)) refus(10709); if (n !== cols.length) { if (!o.cols && auto >= 0 && n === cols.length + 1) refus(8101, o.dit); o.cols ? refus(n < cols.length ? 109 : 110) : refus(213); }
        o.valeurs.forEach(v => v.forEach(e => { if (e.t !== "defaut") { this.controler(e, env); this.typer(e, env); } })); l = this.sec ? [] : o.valeurs.map(v => v.map(e => e.t === "defaut" ? { defaut: true } : [this.val(e, env), this.typer(e, env)]));
      }
      if (o.rend) this.sortie(t, o, []); if (this.sec) return; if (cols.includes(auto) && !force) refus(544, t.nom); if (force && !cols.includes(auto)) inconnu("IDENTITY_INSERT sans donner le numéro");
      this.numero = null; const paires = this.atomique(() => { const p = l.map(v => [null, this.neuve(t, cols, v, force)]), num = this.numero; if (num) { this.cadre.identite = num; this.identite = num; } const D = this.declencher(t, "INSERT", p); if (D.remplace) D.jouer("INSTEAD"); else { this.changer(t, p, "INSERT"); D.jouer("AFTER"); if (num) this.cadre.identite = num; } return p; });
      if (o.rend) this.montrer(this.sortie(t, o, paires.map(p => [...p, "INSERT"]))); this.compte(paires.length);
    }
    /* La table visée par UPDATE et DELETE : son nom, ou le surnom qu'elle porte dans le FROM. Rend [la table, sa place dans la source, la source]. */
    visee(o) {
      if (!o.de) { const t = this.table(o.nom, o.db, o.l); return [t, 0, this.source({ t: "table", nom: o.nom, db: o.db, dit: o.dit, l: o.l }, null)]; }
      const S = this.source(o.de, null); let i = S.sc.findIndex(s => bas(s.alias) === bas(o.nom)); if (i < 0) { const t = this.table(o.nom, o.db, o.l), l = S.sc.map((s, k) => s.r && s.r.nom === t.nom ? k : -1).filter(k => k >= 0); if (l.length !== 1) inconnu("un FROM qui ne nomme pas la table à changer"); i = l[0]; }
      const nom = S.sc[i].r && S.sc[i].r.nom; if (!nom || S.sc[i].r.g !== "TABLE") refus(208, o.dit); return [this.table(nom), i, S];
    }
    viser(o) { const [t, i, S] = this.visee(o), rien = { sc: S.sc, l: vide(S.sc) }; if (o.ou) { if (chercher(o.ou, agrege).length) refus(147); this.controler(o.ou, rien); } const vus = new Map(); if (!this.sec) for (const l of S.lignes) if (!vus.has(l[i]) && l[i].length && t.lignes.includes(l[i]) && (!o.ou || vrai(this.val(o.ou, { sc: S.sc, l })))) vus.set(l[i], { sc: S.sc, l }); return [t, rien, vus]; }
    poserDans(t, poses, rien) { return poses.map(({ c, e }) => { const k = aLaLigne(c.l, () => this.place(t, c.n)); if (t.cols[k].auto) refus(8102, t.cols[k].nom); if (e.t !== "defaut") { this.controler(e, rien); this.typer(e, rien); if (chercher(e, agrege).length) refus(157); } return [k, e]; }); }
    refaire(t, l, poses, env) { const n = l.slice(); poses.forEach(([k, e]) => { const c = t.cols[k], [v, de] = e.t !== "defaut" ? [this.val(e, env), this.typer(e, env)] : c.def ? [this.val(c.def.e, null), this.typer(c.def.e, null)] : [null, RIEN]; n[k] = this.entrerDans(t, c, v, de, "UPDATE"); }); return n; }
    update(o) {
      const [t, rien, vus] = this.viser(o), poses = this.poserDans(t, o.pose, rien), d = poses.find(([k], i) => poses.findIndex(p => p[0] === k) < i); if (d) refus(264, t.cols[d[0]].nom); if (o.rend) this.sortie(t, o, []); if (this.sec) return;
      this.finirEcriture(t, "UPDATE", o, () => [...vus].map(([l, env]) => [l, this.refaire(t, l, poses, env)]));
    }
    delete(o) { const [t, , vus] = this.viser(o); if (o.rend) this.sortie(t, o, []); if (this.sec) return; this.finirEcriture(t, "DELETE", o, () => [...vus.keys()].map(l => [l, null])); }
    finirEcriture(t, quoi, o, faire) {
      const paires = this.atomique(() => { const p = faire(), D = this.declencher(t, quoi, p); if (D.remplace) D.jouer("INSTEAD"); else { this.changer(t, p, quoi); D.jouer("AFTER"); } return p; });
      if (o.rend) this.montrer(this.sortie(t, o, paires.map(p => [...p, quoi]))); this.compte(paires.length);
    }
    merge(o) {
      const t = this.table(o.nom, o.db, o.l), S = this.source({ t: "join", g: "INNER", a: { t: "table", nom: o.nom, dit: o.dit, alias: o.alias, l: o.l }, b: o.src }, null), sc = S.sc, cible = sc[0], src = this.source(o.src, null), rien = { sc, l: vide(sc) }, seule = { sc: src.sc, l: vide(src.sc) }; this.controler(o.on, rien);
      const cas = o.cas.map(c => { const env = c.quand === "TARGET" ? seule : c.quand === "SOURCE" ? { sc: [cible], l: vide([cible]) } : rien; if (c.si) this.controler(c.si, env); if (c.valeurs) { const cols = this.colonnes(t, c.cols, o.l); if (cols.length !== c.valeurs.length) refus(c.cols ? c.valeurs.length < cols.length ? 109 : 110 : 213); if (cols.some(k => t.cols[k].auto)) refus(544, t.nom); c.valeurs.forEach(e => { if (e.t !== "defaut") this.controler(e, env); }); return { ...c, places: cols }; } return c.pose ? { ...c, poses: this.poserDans(t, c.pose, env) } : c; });
      if (o.rend) this.sortie(t, o, []); if (this.sec) return;
      const faits = this.atomique(() => {
        const l = [], touchees = new Set(), geste = (quand, env) => cas.find(c => c.quand === quand && (!c.si || vrai(this.val(c.si, env)))), lies = new Set(), changer = (c, x, env) => { if (!c) return; if (touchees.has(x)) refus(8672); touchees.add(x); l.push(c.pose ? [x, this.refaire(t, x, c.poses, env), "UPDATE"] : [x, null, "DELETE"]); };
        for (const s of src.lignes) { const amis = t.lignes.filter(x => vrai(this.val(o.on, { sc, l: [x, ...s] }))); amis.forEach(x => { lies.add(x); const env = { sc, l: [x, ...s] }; changer(geste("LES DEUX", env), x, env); }); if (!amis.length) { const env = { sc: src.sc, l: s }, c = geste("TARGET", env); if (c) l.push([null, this.neuve(t, c.places, c.valeurs.map(e => e.t === "defaut" ? { defaut: true } : [this.val(e, env), this.typer(e, env)])), "INSERT"]); } }
        t.lignes.filter(x => !lies.has(x)).forEach(x => { const env = { sc: [cible], l: [x] }; changer(geste("SOURCE", env), x, env); });
        this.changer(t, l.map(x => x.slice(0, 2)), "MERGE"); for (const quoi of ["INSERT", "UPDATE", "DELETE"]) { const p = l.filter(x => x[2] === quoi); if (p.length) this.declencher(t, quoi, p).jouer("AFTER"); } return l;
      });
      if (o.rend) this.montrer(this.sortie(t, o, faits)); this.compte(faits.length);
    }

    /* ---------- 9. programmer ---------- */
    dire(x) { if (!this.sec) this.dits.push(x); }
    compte(n) { this.touchees = n; if (!this.options.NOCOUNT) this.dire({ message: "(" + n + " row" + (n === 1 ? "" : "s") + " affected)", compte: true }); }
    montrer(r) { this.dire({ colonnes: r.cols.map(c => c.nom || "(No column name)"), lignes: r.lignes.map(l => l.map(v => v === null ? null : String(v))) }); }
    noter(x) {                                                     // un refus, écrit comme dans l'onglet Messages
      const tete = (n, g, e) => "Msg " + n + ", Level " + g + ", State " + e + (x.proc ? ", Procedure " + x.proc : "") + ", Line " + (x.ligne === undefined ? 1 : x.ligne) + "\n";
      const t = tete(x.n, x.g, x.e) + x.message + (x.suite ? "\n" + tete(x.suite[0], PHRASES[x.suite[0]][0], x.suite.length > 2 ? x.suite[2] : PHRASES[x.suite[0]][1]) + x.suite[1] : "") + (x.termine ? "\nThe statement has been terminated." : ""); this.dits.push({ message: t, refus: true, avant: x.arret === "avant" }); this.refuses.push(t); this.dernier = x.n;
    }
    entrer(cadre, f) {
      if (this.niveau >= 32) refus(217); const avant = [this.cadre, this.options]; this.cadre = this.nouveau(cadre); this.options = { ...this.options }; this.niveau++;
      try { return f(); } finally { [this.cadre, this.options] = avant; this.niveau--; }
    }
    annuler() { if (this.trans) { this.trans.revenir(); this.trans = null; } }
    /* Une transaction se souvient de tout, sauf des numéros automatiques : eux ne reviennent jamais en arrière. */
    debuter() {
      const vieux = [...this.bases].map(([n, b]) => [n, new Map([...b.objets].map(([k, o]) => [k, [o, { ...o, ...Object.fromEntries(["cols", "cles", "fks", "checks", "decls"].filter(x => Array.isArray(o[x])).map(x => [x, o[x].map(y => typeof y === "object" ? { ...y } : y)])) }]]))]);
      return () => { this.bases = new Map(vieux.map(([n, objets]) => [n, { objets: new Map([...objets].map(([k, [o, copie]]) => [k, Object.assign(o, copie, o.g === "TABLE" ? { suivant: o.suivant, decls: o.decls && copie.decls ? copie.decls.map(d => (objets.get(bas(d.nom)) || [d])[0]) : [] } : {})])) }])); };
    }
    suite(l) {
      for (const o of l) {
        let r; try { r = this.executer(o); if (!/^(print|si|bloc|tantque|essayer|declare|retour)$/.test(o.t)) this.dernier = 0; }
        catch (x) { if (!(x instanceof Refus) || x.n === undefined) throw x; if (x.ligne === undefined) x.ligne = o.l; if (x.proc === undefined) x.proc = this.cadre.proc || null; if (this.essais || this.reveils || x.arret || this.options.XACT_ABORT) throw x; this.noter(x); }      // dans un déclencheur, tout refus arrête tout
        if (r) return r;
      }
    }
    /* Avant de jouer un lot, SQL Server relit tout : un nom de colonne faux, et rien ne démarre. Une table qui n'existe pas encore, il attend de voir. */
    lier(l) {
      const essai = (o, f) => { try { this.aSec(f); } catch (x) { if (!(x instanceof Refus) || x.n === undefined || (x.arret === "avant" && x.n !== 208)) { if (x.ligne === undefined) x.ligne = o.l; if (x.proc === undefined) x.proc = this.cadre.proc || null; throw x; } } };
      for (const o of l) {
        if (o.t === "declare") for (const { v, type, e } of o.vars) { if (this.cadre.vars.has(v.n)) avec({ ligne: v.l, proc: this.cadre.proc || null }, () => refus(134, v.dit)); if (e) essai(o, () => this.controler(e, null)); this.cadre.vars.set(v.n, { type, v: null }); }
        else if (/^(requete|insert|update|delete|merge)$/.test(o.t)) essai(o, () => o.t === "requete" ? this.requete(o, null) : this[o.t](o)); else if (o.t === "set") essai(o, () => { avec({ e: 1 }, () => this.variable(o.v)); this.controler(o.e, null); this.typer(o.e, null); });
        else if (o.t === "print") essai(o, () => { if (chercher(o.e, x => x.t === "sous").length) refus(1046); const c = chercher(o.e, x => x.t === "col")[0]; if (c) aLaLigne(c.l, () => refus(128, (c.q ? c.q + "." : "") + c.n)); this.controler(o.e, null); }); else if (o.t === "retour" && o.e) essai(o, () => this.controler(o.e, null)); else if (o.t === "throw" && o.a) o.a.forEach(e => essai(o, () => this.controler(e, null)));
        else if (o.t === "exec") o.args.forEach(a => essai(o, () => { if (a.e.t !== "defaut") this.controler(a.e, null); })); else if (o.t === "si") { essai(o, () => this.controler(o.c, null)); this.lier([o.alors, ...(o.sinon ? [o.sinon] : [])]); } else if (o.t === "tantque") { essai(o, () => this.controler(o.c, null)); this.lier([o.corps]); }
        else if (o.t === "bloc") this.lier(o.corps); else if (o.t === "essayer") { this.lier(o.corps); this.lier(o.secours); }
      }
    }
    executer(o) {
      const v = e => this.val(e, null), T = e => this.typer(e, null);
      switch (o.t) {
        case "requete": { let r; try { r = this.requete(o, null); } catch (x) { if (this.essais && x instanceof Refus && x.n && x.arret !== "avant") this.montrer({ ...this.aSec(() => this.requete(o, null)), lignes: [] }); throw x; } if (r.pose) { this.touchees = r.n; return; } this.montrer(r); this.touchees = r.lignes.length; return; }
        case "insert": case "update": case "delete": case "merge": this[o.t](o); return;
        case "drop": this.drop(o); return;
        case "creerTable": case "alter": case "index": try { this[o.t](o); } catch (x) { if (x instanceof Refus && !x.arret) x.arret = "fin"; throw x; } return;
        case "creerBase": if ([...this.bases.keys()].some(n => bas(n) === bas(o.base))) refus(1801, o.base); this.creerBase(o.base); return;
        case "use": this.base(o.base); this.db = [...this.bases.keys()].find(n => bas(n) === bas(o.base)); return;
        case "truncate": { const t = this.objet(o.nom, o.db); if (!t || t.g !== "TABLE") refus(4701, o.dit); if (this.tables().some(x => x !== t && x.fks.some(f => bas(f.ref) === bas(t.nom)))) refus(4712, o.dit); t.lignes = []; const c = t.cols.find(c => c.auto); if (c) t.suivant = c.auto[0]; return; }
        case "sansIndex": { const t = this.objet(o.nom, o.db), c = t && t.g === "TABLE" && t.cles.find(c => bas(c.nom) === bas(o.index)); if (!c) { if (o.si) return; avec({ e: 7 }, () => refus(3701, "index", o.dit + "." + o.index)); } if (c.regle) inconnu("DROP INDEX sur une contrainte"); t.cles.splice(t.cles.indexOf(c), 1); return; }
        case "eveiller": { const t = this.table(o.sur.nom); for (const d of o.noms ? o.noms.map(n => t.decls.find(d => bas(d.nom) === bas(n)) || avec({ e: 119 }, () => refus(1088, n))) : t.decls) d.actif = o.actif; return; }
        case "forcer": { const t = this.table(o.nom, o.db); if (!t.cols.some(c => c.auto)) inconnu("IDENTITY_INSERT sur une table sans numéro automatique"); this.forcee = o.oui ? t.nom : null; return; }
        case "option": this.options[o.n] = o.oui; return;
        case "objet": this.creerObjet(o); return;
        case "declare": o.vars.forEach(({ v: n, type, e }) => { if (e) this.cadre.vars.get(n.n).v = convertir(v(e), T(e), type); }); return;
        case "set": { const x = this.variable(o.v); x.v = convertir(v(o.e), T(o.e), x.type); return; }
        case "print": { const x = v(o.e); this.dire({ message: x === null ? "" : enTexte(x, T(o.e)), dit: true }); return; }
        case "si": return vrai(v(o.c)) ? this.suite([o.alors]) : o.sinon ? this.suite([o.sinon]) : undefined;
        case "tantque": for (let k = 0; vrai(v(o.c)); k++) { if (k >= 10000) throw new Refus("La boucle ne finit jamais : au bout de 10 000 tours, on l'arrête."); const r = this.suite([o.corps]); if (r === "BREAK") break; if (r && r !== "CONTINUE") return r; } return;
        case "bloc": return this.suite(o.corps);
        case "sortir": return o.ou;
        case "retour": return { retour: o.e ? [v(o.e), T(o.e)] : [zero, INT] };
        case "debut": if (this.trans) this.trans.n++; else this.trans = { n: 1, revenir: this.debuter() }; return;
        case "commit": if (!this.trans || this.trans.seule) refus(3902); if (this.trans.perdue) refus(3930); if (!--this.trans.n) this.trans = null; return;
        case "rollback": if (!this.trans) refus(3903); this.annuler(); return;
        case "throw": {
          if (!o.a) throw Object.assign(this.erreur, { termine: false }); const [n, m, e] = o.a.map(v); if (+n < 50000) refus(35100, n);
          throw Object.assign(new Refus(enTexte(m, T(o.a[1]))), { n: +n, g: 16, e: +e, arret: "fin", ligne: o.l });
        }
        case "essayer": {
          try { this.essais++; try { return this.suite(o.corps); } finally { this.essais--; } }
          catch (x) {
            if (!(x instanceof Refus) || x.n === undefined || (x.arret === "avant" && !x.dehors)) throw x; if (this.trans && (x.arret === "lot" || this.options.XACT_ABORT)) this.trans.perdue = true;
            const avant = this.erreur; this.erreur = x; try { return this.suite(o.secours); } finally { this.erreur = avant; }
          }
        }
        case "exec": return this.exec(o);
      }
    }
    creerObjet(o) {
      const objets = this.base().objets, deja = objets.get(bas(o.nom)); if (o.sorte === "ALTER" ? !deja : deja && o.sorte !== "OU") avec({ proc: o.nom, e: o.sorte === "ALTER" ? 6 : 3 }, () => o.sorte === "ALTER" ? refus(208, o.dit) : refus(2714, o.nom));
      (o.params || []).forEach((q, i, l) => { if (l.findIndex(y => y.nom === q.nom) < i) avec({ ligne: o.l, proc: o.nom }, () => refus(134, q.dit)); }); const x = { ...o, actif: true, params: o.params || [] }, cadre = { vars: new Map(x.params.map(p => [p.nom, { type: p.type, v: null }])), proc: o.nom };
      if (o.g === "TRIGGER") { const t = this.objet(o.sur.nom); if (!t || t.g !== "TABLE") avec({ proc: o.nom }, () => refus(8197, o.sur.dit)); Object.assign(cadre, { pseudo: { inserted: { cols: t.cols, lignes: [] }, deleted: { cols: t.cols, lignes: [] } } }); this.entrer(cadre, () => this.lier(o.corps)); t.decls = [...t.decls.filter(d => d !== deja), x]; }
      else if (o.q) { const r = avec({ proc: o.nom }, () => this.entrer(cadre, () => this.aSec(() => this.requete(o.q, null)))), k = r.cols.findIndex((c, i) => !(o.cols ? o.cols[i] : c.nom)); if (k >= 0) avec({ ligne: o.l, proc: o.nom }, () => refus(4511, k + 1)); const noms = o.cols || r.cols.map(c => c.nom), d = noms.find((n, i) => noms.findIndex(x => bas(x) === bas(n)) < i); if (d) avec({ ligne: o.l, proc: o.nom }, () => refus(4506, d, o.nom)); }
      else { if (o.g === "FUNCTION") { const mal = l => l.forEach(y => { if (/^(insert|update|delete|merge|print)$/.test(y.t)) avec({ ligne: y.l, proc: o.nom, e: y.t === "print" ? 14 : 15 }, () => refus(443, y.t.toUpperCase())); if (y.t === "requete" && !(y.corps.items || []).some(x => x.pose)) avec({ ligne: y.l, proc: o.nom }, () => refus(444)); if (y.t !== "requete") mal([].concat(y.corps || [], y.alors || [], y.sinon || [])); }); mal(o.corps); } this.entrer(cadre, () => this.lier(o.corps)); }
      objets.set(bas(o.nom), x);
    }
    invoquer(f, l) {                                               // une fonction de la base
      if (this.sec) return null; const vars = new Map(f.params.map((p, i) => [p.nom, { type: p.type, v: l[i] && !l[i].t ? convertir(l[i][0], l[i][1], p.type) : p.def ? this.val(p.def, null) : null }]));
      this.essais++; try { const r = this.entrer({ vars, proc: f.nom }, () => { this.lier(f.corps); return this.suite(f.corps); }); return convertir(r.retour[0], r.retour[1], f.type); } finally { this.essais--; }
    }
    exec(o) {
      const p = this.objet(o.nom, o.db); if (p && p.g === "FUNCTION" && p.type) { const v = this.invoquer(p, o.args.map(a => [this.val(a.e, null), this.typer(a.e, null)])); if (o.r) { const x = this.variable(o.r); x.v = convertir(v, p.type, x.type); } return; } if (!p || p.g !== "PROCEDURE") /^(sp|xp)_/i.test(o.nom) ? inconnu(o.nom) : refus(2812, o.dit); const donnes = new Map(), n0 = this.trans ? this.trans.n : 0, refuser = (...a) => { try { refus(...a); } catch (x) { throw Object.assign(x, { proc: p.nom, ligne: 0 }); } };
      if (!p.params.length && o.args.length) refuser(8146, p.nom); if (o.args.length > p.params.length) refuser(8144, p.nom);
      const oubli = p.params.find((q, i) => q.def === undefined && !o.args.some((a, k) => a.v ? a.v.n === q.nom : k === i)); if (oubli) refuser(201, p.nom, oubli.dit);
      o.args.forEach((a, i) => { const q = a.v ? p.params.find(x => x.nom === a.v.n) : p.params[i]; if (!q) refuser(8145, a.v.dit, p.nom); if (a.sortie && !q.sortie) refuser(8162, q.dit); donnes.set(q.nom, a); });
      const vars = new Map(p.params.map(q => { const a = donnes.get(q.nom); if (!a || a.e.t === "defaut") { if (q.def === undefined) refuser(201, p.nom, q.dit); return [q.nom, { type: q.type, v: convertir(this.val(q.def, null), this.typer(q.def, null), q.type) }]; } const de = this.typer(a.e, null), v = this.val(a.e, null); try { return [q.nom, { type: q.type, v: convertir(v, de, q.type) }]; } catch (x) { return x.n === 245 || x.n === 241 ? avec({ e: 1 }, () => refuser(8114, de.nom, q.type.nom)) : (() => { throw x; })(); } }));
      let r; try { r = this.entrer({ vars, proc: p.nom }, () => { this.lier(p.corps); return this.suite(p.corps); }); } catch (x) { if (x instanceof Refus && x.arret === "avant") { x.dehors = true; if (!this.essais) x.arret = ""; } throw x; }
      for (const [nom, a] of donnes) if (a.sortie && a.e.t === "var") { const x = this.variable(a.e), y = vars.get(nom); x.v = convertir(y.v, y.type, x.type); } if (o.r) { const x = this.variable(o.r); x.v = convertir(r && r.retour ? r.retour[0] : zero, INT, x.type); }
      const n1 = this.trans ? this.trans.n : 0; if (n1 !== n0) refuser(266, n0, n1);
    }

    /* ---------- 10. le client ---------- */
    lot(texte) {
      this.cadre = this.nouveau({ identite: this.cadre.identite }); Object.assign(this, { essais: 0, reveils: 0, niveau: 0, erreur: null });
      try { const l = new LecteurT(texte).lot(); this.lier(l); this.suite(l); if (this.trans && this.trans.perdue) { this.annuler(); refus(3998); } }
      catch (x) { if (!(x instanceof Refus) || x.n === undefined) throw x; if (this.trans && (x.arret === "lot" || x.annule || this.trans.perdue || this.options.XACT_ABORT) && x.arret !== "avant") this.annuler(); this.noter(x); }
    }
    jouer(texte) {
      this.dits = []; this.refuses = [];
      try { for (const l of decouper(texte)) if (l.trim()) this.lot(l); } catch (x) { if (!(x instanceof Refus)) throw x; return { resultats: this.dits.slice(0, 20), erreur: x.message }; }
      if (!this.dits.length) this.dits.push({ message: "Commands completed successfully.", compte: true }); return { resultats: this.dits, erreur: this.refuses[0] || "" };
    }
  }
  /* GO, seul sur sa ligne, n'est pas du T-SQL : c'est l'outil qui envoie ce qui précède. */
  const decouper = t => t.split(/^[ \t]*GO[ \t]*(?:--.*)?(?:\r?\n|$)/im);

  /* Les refus du jeu, en français : leur numéro, et ce qu'ils veulent dire. */
  const COMPTE = "Il n'y a pas autant de valeurs que de colonnes.", OCCUPE = "Ce nom est déjà pris.", DOUBLON = "Cette valeur est déjà prise, dans une colonne où elle ne sert qu'une fois.", DEBORDE = "Ce nombre ne tient pas dans ce type.";
  const ILLISIBLE = "SQL Server ne lit pas de date dans ce texte.", SANS_TRANS = "Aucune transaction n'est ouverte : il n'y a rien à valider ni à annuler.", TENUE = "Quelque chose dépend encore de cette colonne : une contrainte, un index ou une vue.", PAS_NOMBRE = "Ce texte ne se change pas en nombre.";
  const sens = {
    102: "SQL Server ne comprend pas la phrase. L'erreur est au mot cité, ou juste avant.", 105: "Une apostrophe ouvre un texte, et rien ne le ferme.", 109: COMPTE, 110: COMPTE, 120: COMPTE, 121: COMPTE, 213: COMPTE,
    111: "Cet ordre veut être le premier de son lot : il lui faut un <code>GO</code> juste avant, seul sur sa ligne.", 116: "Ce qu'il y a entre parenthèses ne doit montrer qu'une colonne.", 134: "Cette variable est déjà déclarée, dans ce lot.",
    137: "Cette variable n'est pas déclarée, dans ce lot.", 141: "Un même <code>SELECT</code> range dans des variables, ou montre des lignes. Pas les deux.", 145: "Avec <code>DISTINCT</code>, on ne trie que sur ce qu'on montre.",
    147: "Un calcul comme <code>COUNT</code> n'a pas sa place dans un <code>WHERE</code> : les lignes ne sont pas encore regroupées.", 156: "Ce mot-là est réservé, et il n'est pas à sa place. L'erreur est là, ou juste avant.", 174: "Il n'y a pas le bon nombre de valeurs entre les parenthèses.",
    178: "Ici, <code>RETURN</code> ne rend pas de valeur.", 189: "Il n'y a pas le bon nombre de valeurs entre les parenthèses.", 195: "Aucune fonction de SQL Server ne porte ce nom. Les tiennes s'appellent avec <code>dbo.</code> devant.", 201: "Il manque une valeur à cette procédure.",
    205: "Les <code>SELECT</code> réunis doivent montrer le même nombre de colonnes.", 207: "Aucune colonne ne porte ce nom ici.", 208: "Aucune table ne porte ce nom.", 209: "Plusieurs tables ont une colonne de ce nom : dis laquelle, avec son nom devant et un point.",
    220: DEBORDE, 8115: DEBORDE, 241: ILLISIBLE, 242: "Cette date n'existe pas.", 245: PAS_NOMBRE, 8114: PAS_NOMBRE, 313: "Il manque une valeur entre les parenthèses de la fonction.", 319: "Avant un <code>WITH</code>, l'ordre précédent se termine par un point-virgule.",
    512: "La requête entre parenthèses rend plusieurs lignes, là où il en faut une.", 515: "Cette colonne est obligatoire : il lui faut une valeur.", 544: "SQL Server numérote cette colonne tout seul : on ne lui donne pas de valeur.",
    547: "Une règle dit non : un <code>CHECK</code>, ou un lien avec une autre table. Son nom est dans la phrase.", 1033: "Un <code>ORDER BY</code> n'a pas sa place ici, à moins d'un <code>TOP</code>.", 1505: "Il y a déjà des doublons : cette colonne ne peut pas devenir unique.",
    1767: "La table désignée n'existe pas encore.", 1088: "Cela n'existe pas dans cette base.", 2601: DOUBLON, 2627: DOUBLON, 2628: "C'est trop long pour cette colonne.", 2705: OCCUPE, 2714: OCCUPE, 2812: "Aucune procédure ne porte ce nom.", 3701: "Il n'y a rien de ce nom-là à effacer.",
    3726: "Une autre table pointe vers celle-ci : on ne l'efface pas.", 3728: "Aucune contrainte ne porte ce nom.", 3902: SANS_TRANS, 3903: SANS_TRANS, 4104: "Aucune table de cette requête ne porte ce nom, ou ce surnom.", 4108: "Une fonction de fenêtre se calcule après le <code>WHERE</code> : range-la d'abord dans un <code>WITH</code>.",
    4121: "Aucune fonction ne porte ce nom.", 4145: "Il faut ici une condition, vraie ou fausse : une comparaison, par exemple.", 4712: "Une autre table pointe vers celle-ci : on ne la vide pas d'un coup.", 4901: "Des lignes existent déjà : une nouvelle colonne obligatoire a besoin d'une valeur par défaut, pour elles.",
    4922: TENUE, 5074: TENUE, 8120: "Cette colonne n'est ni dans le <code>GROUP BY</code>, ni dans un calcul : pour tout un groupe, laquelle montrer ?", 8121: "<code>HAVING</code> trie des groupes : une colonne seule n'y a pas sa place, sauf si c'est elle qui fait le groupe.", 8134: "On ne divise pas par zéro.",
    8144: "Il y a trop de valeurs pour cette procédure.", 8145: "Cette procédure n'attend pas de valeur de ce nom.", 8155: "Dans une table écrite entre parenthèses, chaque colonne a besoin d'un nom.", 8156: "Dans une table écrite entre parenthèses, deux colonnes ne portent pas le même nom.",
    8162: "Cette procédure ne rend rien par cette variable : là où elle est créée, il manque <code>OUTPUT</code>.", 8672: "Plusieurs lignes de la source visent la même ligne : <code>MERGE</code> ne sait pas laquelle suivre.", 10713: "<code>MERGE</code> se termine par un point-virgule."
  };

  return { Base: Serveur, decouper, nom: "SQL Server", rien: "(0 rows affected)", sens };
});
