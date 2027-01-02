-- Des ordres de toutes sortes, justes et faux, un par bloc : la page (sqlserver.js) doit y répondre exactement comme le vrai SQL Server.
-- _verify_jeu.js les ajoute à ceux des jeux quand le vrai est là. Le premier bloc est la base de tous les autres.
CREATE TABLE CATEGORIE (idCategorie INT PRIMARY KEY, libelle NVARCHAR(60) NOT NULL);
CREATE TABLE JEU (idJeu INT IDENTITY(1,1) CONSTRAINT PK_Jeu PRIMARY KEY, titre NVARCHAR(120) NOT NULL, prix DECIMAL(6,2) NOT NULL, stock INT NOT NULL CONSTRAINT DF_stock DEFAULT 0, idCategorie INT NOT NULL, maker NVARCHAR(20) NULL,
  CONSTRAINT FK_Jeu_Cat FOREIGN KEY (idCategorie) REFERENCES CATEGORIE(idCategorie), CONSTRAINT CK_prix CHECK (prix >= 0));
CREATE TABLE LOUER (idLoc INT IDENTITY(1,1) PRIMARY KEY, idJeu INT NOT NULL CONSTRAINT FK_Louer_Jeu REFERENCES JEU(idJeu), debut DATE NOT NULL, jours INT NOT NULL DEFAULT 7);
INSERT INTO CATEGORIE VALUES (1, N'Stratégie'), (2, N'Famille'), (3, N'Vide');
INSERT INTO JEU (titre, prix, stock, idCategorie, maker) VALUES (N'Catan', 5.00, 3, 1, N'Zoé'), (N'Azul', 4.00, 0, 1, NULL), (N'Dixit', 3.50, 4, 2, N'Éric'), (N'Échecs', 4.00, 9, 1, N'eric'), (N'Go', 2.25, 1, 2, NULL);
INSERT INTO LOUER (idJeu, debut, jours) VALUES (1, '2027-01-10', 7), (1, '2027-01-12', 3), (3, '2026-12-31', 14);
-- ====
SELECT titre, prix FROM JEU ORDER BY prix DESC, titre;
-- ====
SELECT TOP 2 titre FROM JEU ORDER BY prix DESC
SELECT TOP (3) WITH TIES titre, prix FROM JEU ORDER BY prix DESC;
SELECT TOP 50 PERCENT titre FROM JEU ORDER BY titre;
-- ====
SELECT titre, prix * 1.21 AS ttc, prix * 2 AS double, prix + 1 AS plus, prix / 2 AS moitie, prix / 3 AS tiers, prix - 0.5 AS moins, prix % 2 AS reste FROM JEU ORDER BY idJeu;
-- ====
SELECT 7 / 2, 7 / 2.0, 7 % 3, 7 / 2.00, 1 / 3.0, 2 / 3.0, -7 / 2, 10 * 1.5, 0.1 + 0.2, 1.5 * 1.5, 100 / 7.5;
-- ====
SELECT AVG(stock), AVG(prix), SUM(prix), SUM(stock), MIN(titre), MAX(prix), COUNT(*), COUNT(maker), COUNT(DISTINCT prix) FROM JEU;
-- ====
SELECT AVG(prix) * 1.21, AVG(prix * 1.21), SUM(prix) / COUNT(*), AVG(stock * 1.0), AVG(CAST(stock AS DECIMAL(5,2))), ROUND(AVG(prix), 2), CAST(AVG(prix) AS DECIMAL(6,2)) FROM JEU;
-- ====
SELECT ROUND(12.345, 2), ROUND(12.355, 1), ROUND(-2.5, 0), CEILING(12.1), FLOOR(-12.1), ABS(-3), ABS(-3.5), SIGN(-2), POWER(2, 10), SQRT(16), CEILING(5), ROUND(7, -1);
-- ====
SELECT CONCAT(titre, ' - ', prix, ' EUR'), CONCAT(titre, maker), titre + N' (' + maker + N')', titre + ' - ' + CAST(prix AS NVARCHAR) FROM JEU ORDER BY idJeu;
-- ====
SELECT titre + ' - ' + prix FROM JEU;
-- ====
SELECT titre + stock FROM JEU;
-- ====
SELECT 'prix : ' + 5;
-- ====
SELECT '5' + 3, '5' * 2, '2.5' + 1.0;
-- ====
SELECT DISTINCT idCategorie FROM JEU ORDER BY idCategorie;
-- ====
SELECT DISTINCT idCategorie FROM JEU ORDER BY titre;
-- ====
SELECT titre FROM JEU WHERE prix < 5 AND stock > 0 OR titre = 'catan' ORDER BY titre;
-- ====
SELECT titre FROM JEU WHERE titre LIKE N'[A-D]%' ORDER BY titre;
SELECT titre FROM JEU WHERE titre LIKE N'[^A-D]%' ORDER BY titre;
SELECT titre FROM JEU WHERE titre LIKE N'_a%' ORDER BY titre;
SELECT titre FROM JEU WHERE titre LIKE N'[A-F]%' ORDER BY titre;
SELECT titre FROM JEU WHERE titre LIKE N'e%';
SELECT titre FROM JEU WHERE titre LIKE N'%T' ORDER BY titre;
-- ====
SELECT titre FROM JEU WHERE maker = N'éric' ORDER BY titre;
SELECT titre FROM JEU WHERE maker = NULL;
SELECT titre FROM JEU WHERE maker IS NULL ORDER BY titre;
SELECT titre FROM JEU WHERE maker <> N'Zoé' ORDER BY titre;
SELECT titre FROM JEU WHERE maker NOT IN (N'Zoé', NULL);
-- ====
SELECT titre, maker FROM JEU ORDER BY maker, titre;
SELECT titre, maker FROM JEU ORDER BY maker DESC, titre DESC;
-- ====
SELECT titre FROM JEU ORDER BY titre OFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY;
SELECT titre FROM JEU ORDER BY titre OFFSET 3 ROWS;
DECLARE @p INT = 2, @t INT = 2;
SELECT titre FROM JEU ORDER BY titre OFFSET (@p - 1) * @t ROWS FETCH NEXT @t ROWS ONLY;
-- ====
SELECT titre FROM JEU OFFSET 0 ROWS FETCH NEXT 2 ROWS ONLY;
-- ====
SELECT titre FROM JEU WHERE prix > 1 OFFSET 0 ROWS FETCH NEXT 2 ROWS ONLY;
-- ====
SELECT TOP 2 titre FROM JEU ORDER BY titre OFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY;
-- ====
SELECT titre FROM JEU LIMIT 2;
-- ====
SELECT titre FROM JEU ORDER BY prix LIMIT 2;
-- ====
SELECT titre, prix * 1.21 AS ttc FROM JEU WHERE ttc > 5;
-- ====
SELECT titre, prix * 1.21 AS ttc FROM JEU ORDER BY ttc DESC, titre;
-- ====
SELECT titre, prix AS p FROM JEU ORDER BY p * 2;
-- ====
SELECT nom FROM JEU;
-- ====
SELECT titre,
  nom
FROM JEU;
-- ====
SELECT * FROM JEUX;
-- ====
PRINT 'avant';
SELECT * FROM JEUX;
PRINT 'après';
-- ====
SELECT x.titre FROM JEU AS j;
-- ====
SELECT JEU.titre FROM JEU AS j;
-- ====
SELECT idCategorie FROM JEU INNER JOIN CATEGORIE ON JEU.idCategorie = CATEGORIE.idCategorie;
-- ====
SELECT titre prix, FROM JEU;
-- ====
SELECT titre prix FROM JEU WHERE idJeu = 1;
-- ====
SELECT titre FROM;
-- ====
SELECT titre FROM JEU WHERE;
-- ====
SELECT titre FROM JEU WHERE stock;
-- ====
SELECT titre FROM JEU WHERE (stock) ORDER BY titre;
-- ====
SELECT titre FROM JEU WHERE prix >;
-- ====
SELECT titre FROM JEU ORDER titre;
-- ====
SELECT titre FROM JEU GROUP idCategorie;
-- ====
SELECT titre FORM JEU;
-- ====
SELCT titre FROM JEU;
-- ====
SELCT * FROM JEU;
-- ====
SELECT titre FROM JEU WHERE titre = "Catan";
-- ====
SELECT titre FROM JEU WHERE titre = Catan;
-- ====
SELECT titre FROM JEU WHERE titre = 'Catan;
-- ====
SELECT COUNT(* FROM JEU;
-- ====
SELECT LEN(N'été  '), LEN(''), UPPER(N'été'), LOWER(N'ÉTÉ'), LEFT(N'Catan', 2), RIGHT(N'Catan', 2), SUBSTRING(N'Catan', 2, 3), SUBSTRING(N'Catan', 4, 10), LTRIM('  a '), RTRIM(' a  ') + '|', TRIM('  a  ') + '|', REPLACE(N'Catan', N'A', N'o'), REVERSE(N'Catan'), CHARINDEX(N'T', N'Catan'), REPLICATE('ab', 3), SPACE(2) + '|', STUFF(N'Catan', 2, 1, N'oo');
-- ====
SELECT GETDATE(), SYSDATETIME(), CAST(GETDATE() AS DATE), DATEADD(day, 7, GETDATE()), DATEADD(month, 1, '2027-01-31'), DATEADD(day, jours, debut), DATEDIFF(day, debut, GETDATE()), YEAR(debut), MONTH(debut), DAY(debut) FROM LOUER ORDER BY idLoc;
-- ====
SELECT DATEDIFF(year, '2026-12-31', '2027-01-01'), DATEDIFF(month, '2027-01-31', '2027-02-01'), DATEDIFF(hour, '2027-01-15T08:59:00', GETDATE()), DATEDIFF(week, '2027-01-09', '2027-01-10'), DATEPART(weekday, '2027-01-15'), DATENAME(month, '2027-01-15'), DATENAME(weekday, '2027-01-15'), EOMONTH('2027-02-10'), DATEFROMPARTS(2027, 2, 3), DATEPART(quarter, '2027-05-01');
-- ====
SELECT FORMAT(GETDATE(), 'dd/MM/yyyy'), FORMAT(GETDATE(), 'dd/MM/yyyy HH:mm'), FORMAT(GETDATE(), 'dddd d MMMM yyyy', 'fr-FR'), FORMAT(12.5, 'N2'), FORMAT(12.5, '0.00'), FORMAT(7, '000'), FORMAT(12.5, 'N2', 'fr-FR'), FORMAT(7, 'D3'), FORMAT(1234.5, 'N2'), FORMAT(GETDATE(), 'd', 'fr-FR'), FORMAT(GETDATE(), 'MMMM', 'fr-FR');
-- ====
SELECT CONVERT(NVARCHAR, GETDATE(), 103), CONVERT(VARCHAR(10), GETDATE(), 120), CONVERT(NVARCHAR(10), debut, 104), CONVERT(NVARCHAR, debut), CONVERT(DATE, '15/01/2027', 103), CAST(GETDATE() AS NVARCHAR), CONCAT('le ', debut), CONCAT('le ', GETDATE()), CONVERT(VARCHAR, debut, 106), CONVERT(VARCHAR(8), GETDATE(), 108), CONVERT(CHAR(8), debut, 112) FROM LOUER WHERE idLoc = 1;
-- ====
SELECT CAST(5.99 AS INT), CAST(-5.99 AS INT), CAST(5.995 AS DECIMAL(6,2)), CAST('12' AS INT) + 1, CAST(N'3.7' AS DECIMAL(4,1)), CAST(3 AS DECIMAL(5,2)), CAST(1 AS BIT), CAST(0 AS BIT), CAST(N'abcdef' AS NVARCHAR(3)), CAST(12.50 AS NVARCHAR(10)), TRY_CAST('x' AS INT), TRY_CONVERT(DATE, '2027-02-30');
-- ====
SELECT CAST('abc' AS INT);
-- ====
SELECT CAST(N'3.7' AS INT);
-- ====
SELECT CAST(N'abc' AS DECIMAL(5,2));
-- ====
SELECT CAST('2027-02-30' AS DATE);
-- ====
SELECT CAST('2027-02-30' AS DATETIME);
-- ====
SELECT CAST(N'31/12/2027' AS DATE);
-- ====
SELECT CAST(1234.5 AS DECIMAL(5,2));
-- ====
SELECT CAST(300 AS TINYINT);
-- ====
SELECT 2147483647 + 1;
-- ====
SELECT ISNULL(maker, N'inconnu'), COALESCE(maker, NULL, N'?'), IIF(stock > 0, N'dispo', N'épuisé'), CASE WHEN stock = 0 THEN N'épuisé' WHEN stock < 3 THEN N'bientôt' ELSE N'dispo' END, CASE idCategorie WHEN 1 THEN 'un' ELSE 'autre' END, NULLIF(stock, 0) FROM JEU ORDER BY idJeu;
-- ====
SELECT ISNULL(NULL, 5), COALESCE(NULL, 2.5), IIF(1 = 1, 1, 2.5), CASE WHEN 1 = 2 THEN 1 END, ISNULL(CAST(NULL AS NVARCHAR(3)), N'abcdef');
-- ====
SELECT LEN('a', 'b');
-- ====
SELECT LEFT('abc');
-- ====
SELECT LENGTH('abc');
-- ====
SELECT IFNULL(maker, 'x') FROM JEU;
-- ====
SELECT ISNULL(maker) FROM JEU;
-- ====
SELECT DATEADD(jour, 1, GETDATE());
-- ====
SELECT 'Δράκων', N'Δράκων', 'œuf €', N'œuf €';
-- ====
SELECT idCategorie, COUNT(*) AS nb, AVG(prix) AS moyenne FROM JEU GROUP BY idCategorie HAVING COUNT(*) >= 3 ORDER BY idCategorie;
-- ====
SELECT idCategorie, titre FROM JEU GROUP BY idCategorie;
-- ====
SELECT idCategorie, COUNT(*) FROM JEU;
-- ====
SELECT j.idCategorie, j.titre, COUNT(*) FROM JEU j GROUP BY j.idCategorie;
-- ====
SELECT idCategorie, COUNT(*) AS nb FROM JEU GROUP BY idCategorie HAVING prix > 3;
-- ====
SELECT idCategorie, COUNT(*) AS nb FROM JEU GROUP BY idCategorie ORDER BY titre;
-- ====
SELECT idCategorie, COUNT(*) AS nb FROM JEU GROUP BY idCategorie HAVING nb >= 3;
-- ====
SELECT idCategorie, COUNT(*) AS nb FROM JEU WHERE COUNT(*) >= 3 GROUP BY idCategorie;
-- ====
SELECT idCategorie AS c, COUNT(*) AS nb FROM JEU GROUP BY c;
-- ====
SELECT idCategorie, COUNT(*) FROM JEU GROUP BY 1;
-- ====
SELECT SUM(titre) FROM JEU;
-- ====
SELECT YEAR(debut) AS an, COUNT(*) AS n FROM LOUER GROUP BY YEAR(debut) ORDER BY an;
-- ====
SELECT j.titre, c.libelle FROM JEU AS j INNER JOIN CATEGORIE AS c ON j.idCategorie = c.idCategorie ORDER BY j.titre;
-- ====
SELECT c.libelle, COUNT(j.idJeu) AS nb, COUNT(*) AS lignes FROM CATEGORIE c LEFT JOIN JEU j ON j.idCategorie = c.idCategorie GROUP BY c.libelle ORDER BY nb DESC, c.libelle;
-- ====
SELECT c.libelle, j.titre, l.debut FROM LOUER l INNER JOIN JEU j ON j.idJeu = l.idJeu INNER JOIN CATEGORIE c ON c.idCategorie = j.idCategorie ORDER BY l.debut;
-- ====
SELECT c.libelle, j.titre FROM JEU j RIGHT JOIN CATEGORIE c ON c.idCategorie = j.idCategorie ORDER BY c.libelle, j.titre;
SELECT c.libelle, j.titre FROM JEU j FULL JOIN CATEGORIE c ON c.idCategorie = j.stock ORDER BY c.libelle, j.titre;
SELECT COUNT(*) FROM JEU CROSS JOIN CATEGORIE;
-- ====
SELECT j.titre FROM JEU j INNER JOIN CATEGORIE c WHERE c.idCategorie = 1;
-- ====
SELECT titre FROM JEU JOIN CATEGORIE ON idCategorie = idCategorie;
-- ====
SELECT titre FROM JEU, JEU;
-- ====
SELECT titre FROM JEU WHERE prix > (SELECT AVG(prix) FROM JEU) ORDER BY titre;
SELECT titre FROM JEU WHERE idCategorie IN (SELECT idCategorie FROM CATEGORIE WHERE libelle LIKE N'Fam%') ORDER BY titre;
SELECT titre FROM JEU j WHERE EXISTS (SELECT 1 FROM LOUER l WHERE l.idJeu = j.idJeu) ORDER BY titre;
SELECT titre FROM JEU j WHERE NOT EXISTS (SELECT * FROM LOUER l WHERE l.idJeu = j.idJeu) ORDER BY titre;
SELECT titre, (SELECT COUNT(*) FROM LOUER l WHERE l.idJeu = j.idJeu) AS n FROM JEU j ORDER BY titre;
SELECT titre FROM JEU WHERE prix >= ALL (SELECT prix FROM JEU);
-- ====
SELECT titre FROM JEU WHERE prix = (SELECT prix FROM JEU);
-- ====
SELECT titre FROM JEU WHERE prix IN (SELECT prix, titre FROM JEU);
-- ====
SELECT titre FROM JEU WHERE prix = (SELECT prix, titre FROM JEU);
-- ====
SELECT titre FROM JEU WHERE idCategorie IN (SELECT idCategorie FROM CATEGORIE ORDER BY libelle);
-- ====
WITH stats AS (SELECT idCategorie, AVG(prix) AS moyenne FROM JEU GROUP BY idCategorie)
SELECT c.libelle, s.moyenne FROM stats AS s INNER JOIN CATEGORIE AS c ON c.idCategorie = s.idCategorie ORDER BY c.libelle;
-- ====
PRINT 'a'
WITH x AS (SELECT 1 AS n) SELECT n FROM x;
-- ====
WITH x AS (SELECT 1 AS n) SELECT n FROM x; SELECT n FROM x;
-- ====
WITH x AS (SELECT idCategorie, COUNT(*) FROM JEU GROUP BY idCategorie) SELECT * FROM x;
-- ====
WITH n AS (SELECT 1 AS k UNION ALL SELECT k + 1 FROM n WHERE k < 5) SELECT k FROM n;
-- ====
WITH a AS (SELECT * FROM JEU WHERE prix >= 4), b AS (SELECT titre FROM a WHERE stock > 0) SELECT titre FROM b ORDER BY titre;
-- ====
SELECT * FROM (SELECT titre, prix FROM JEU WHERE prix > 4) AS x;
SELECT * FROM (VALUES (1, N'a'), (2, N'b')) AS v(id, nom);
-- ====
SELECT * FROM (SELECT titre, prix FROM JEU WHERE prix > 4);
-- ====
SELECT titre, prix, ROW_NUMBER() OVER (ORDER BY prix DESC, titre) AS numero, RANK() OVER (ORDER BY prix DESC) AS rang, DENSE_RANK() OVER (ORDER BY prix DESC) AS dense, NTILE(2) OVER (ORDER BY prix DESC, titre) AS moitie FROM JEU ORDER BY numero;
-- ====
SELECT titre, AVG(prix) OVER (PARTITION BY idCategorie) AS moyenne, SUM(stock) OVER (ORDER BY idJeu) AS cumul, LAG(titre) OVER (ORDER BY idJeu) AS avant, LEAD(titre, 1, N'fin') OVER (ORDER BY idJeu) AS apres FROM JEU ORDER BY idJeu;
-- ====
WITH classe AS (SELECT titre, idCategorie, ROW_NUMBER() OVER (PARTITION BY idCategorie ORDER BY prix DESC) AS r FROM JEU) SELECT titre, idCategorie FROM classe WHERE r = 1 ORDER BY idCategorie;
-- ====
SELECT titre, ROW_NUMBER() OVER (ORDER BY prix) AS r FROM JEU WHERE r = 1;
-- ====
SELECT titre FROM JEU WHERE ROW_NUMBER() OVER (ORDER BY prix) = 1;
-- ====
SELECT titre, ROW_NUMBER() AS r FROM JEU;
-- ====
SELECT titre, ROW_NUMBER() OVER (PARTITION BY idCategorie) AS r FROM JEU;
-- ====
SELECT idCategorie, COUNT(*) AS n, RANK() OVER (ORDER BY COUNT(*) DESC) AS rang FROM JEU GROUP BY idCategorie ORDER BY rang;
-- ====
DECLARE @seuil DECIMAL(5,2) = 4.00, @nb INT;
SET @nb = (SELECT COUNT(*) FROM JEU WHERE prix >= @seuil);
SELECT @nb AS total, @seuil AS seuil;
PRINT @nb;
PRINT @seuil;
PRINT N'Il y en a ' + CAST(@nb AS NVARCHAR(5));
-- ====
DECLARE @nb INT = 3;
PRINT 'Il y en a ' + @nb;
-- ====
DECLARE @a INT = 1;
DECLARE @a INT = 2;
-- ====
PRINT @x;
-- ====
SET @x = 1;
-- ====
DECLARE @x INT = 1;
GO
PRINT @x;
-- ====
DECLARE @x INT;
SELECT @x AS vide, @x + 1 AS plus;
IF @x = NULL PRINT 'égal' ELSE PRINT 'pas égal';
IF @x IS NULL PRINT 'vide';
-- ====
IF (SELECT COUNT(*) FROM JEU) = 0 PRINT N'Catalogue vide'; ELSE PRINT N'Il y a des jeux';
IF EXISTS (SELECT 1 FROM JEU WHERE stock = 0) BEGIN PRINT 'un'; PRINT 'deux'; END
-- ====
DECLARE @i INT = 1;
WHILE @i <= 5
BEGIN
  IF @i = 2 BEGIN SET @i += 1; CONTINUE; END
  IF @i = 5 BREAK;
  PRINT CONCAT(N'Étape ', @i);
  SET @i = @i + 1;
END
-- ====
IF 1 = 1 THEN PRINT 'a';
-- ====
IF 1 = 1 PRINT 'a' PRINT 'b' ELSE PRINT 'c';
-- ====
BEGIN PRINT 'a';
-- ====
DECLARE @t NVARCHAR(100) = N''; SELECT @t = @t + titre + N' ' FROM JEU; PRINT @t;
-- ====
DECLARE @n INT; SELECT @n = COUNT(*), titre FROM JEU;
-- ====
DECLARE @t NVARCHAR; SET @t = N'abc'; PRINT @t;
-- ====
DECLARE @d DATE = GETDATE(); PRINT @d; PRINT GETDATE(); PRINT NULL; PRINT 1.50; PRINT '';
-- ====
CREATE PROCEDURE ParCategorie @id INT AS
BEGIN
  SET NOCOUNT ON;
  SELECT titre, prix FROM JEU WHERE idCategorie = @id ORDER BY prix, titre;
END;
GO
EXEC ParCategorie @id = 1;
EXEC ParCategorie 2;
EXECUTE dbo.ParCategorie 3;
GO
ParCategorie 1;
-- ====
CREATE PROCEDURE P @a INT, @b NVARCHAR(10) = N'rien' AS PRINT CONCAT(@a, @b);
GO
EXEC P 1; EXEC P 1, N'x'; EXEC P @b = N'y', @a = 2; EXEC P @a = 3; EXEC P 4, DEFAULT;
GO
EXEC P;
GO
EXEC P 1, N'a', 3;
GO
EXEC P @c = 1;
GO
EXEC P N'abc';
GO
EXEC P 1 + 1;
-- ====
CREATE PROCEDURE Compter @id INT, @total INT OUTPUT AS
BEGIN
  SELECT @total = COUNT(*) FROM JEU WHERE idCategorie = @id;
END;
GO
DECLARE @n INT;
EXEC Compter @id = 1, @total = @n OUTPUT;
PRINT @n;
EXEC Compter 2, @n;
PRINT @n;
EXEC Compter 2, @n OUTPUT;
PRINT @n;
-- ====
CREATE PROCEDURE P AS SELECT nom FROM JEU;
-- ====
CREATE PROCEDURE P AS SELECT * FROM PLUS_TARD;
GO
PRINT 'avant';
EXEC P;
PRINT 'après';
-- ====
PRINT 'a';
CREATE PROCEDURE P AS PRINT 'b';
-- ====
CREATE PROCEDURE P AS BEGIN PRINT 'dedans'; END
EXEC P;
GO
EXEC P;
-- ====
CREATE PROCEDURE P AS PRINT 'un';
GO
CREATE PROCEDURE P AS PRINT 'deux';
GO
ALTER PROCEDURE P AS PRINT 'trois';
GO
EXEC P;
CREATE OR ALTER PROCEDURE P AS PRINT 'quatre';
GO
EXEC P;
DROP PROCEDURE P;
EXEC P;
-- ====
ALTER PROCEDURE Inconnue AS PRINT 'a';
-- ====
DROP PROCEDURE Inconnue;
-- ====
DROP PROCEDURE IF EXISTS Inconnue;
-- ====
CREATE PROCEDURE P AS BEGIN INSERT INTO LOUER (idJeu, debut) VALUES (2, GETDATE()); RETURN 7; END;
GO
DECLARE @r INT; EXEC @r = P; PRINT @r; SELECT SCOPE_IDENTITY() AS portee, @@IDENTITY AS partout;
-- ====
CREATE FUNCTION PrixTTC (@ht DECIMAL(6,2)) RETURNS DECIMAL(6,2) AS
BEGIN
  RETURN @ht * 1.21;
END;
GO
SELECT titre, dbo.PrixTTC(prix) AS ttc FROM JEU ORDER BY titre;
GO
SELECT PrixTTC(prix) FROM JEU;
GO
SELECT dbo.PrixHT(prix) FROM JEU;
-- ====
CREATE FUNCTION F (@id INT) RETURNS TABLE AS RETURN (SELECT titre, prix FROM JEU WHERE idCategorie = @id);
GO
SELECT * FROM dbo.F(1) ORDER BY titre;
SELECT f.titre FROM dbo.F(2) AS f ORDER BY f.titre;
GO
SELECT dbo.F(1);
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN IF @x > 0 RETURN 1; END;
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN INSERT INTO CATEGORIE VALUES (9, N'x'); RETURN 1; END;
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN DECLARE @r INT = 1; WHILE @x > 1 BEGIN SET @r = @r * @x; SET @x = @x - 1; END; RETURN @r; END;
GO
SELECT dbo.F(5), dbo.F(0);
-- ====
BEGIN TRY
  INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Test', 1, 999);
  PRINT 'jamais';
END TRY
BEGIN CATCH
  PRINT N'Erreur : ' + ERROR_MESSAGE();
  PRINT ERROR_NUMBER();
  PRINT ERROR_LINE();
  PRINT ERROR_SEVERITY();
  PRINT ERROR_STATE();
END CATCH;
PRINT 'suite';
SELECT ERROR_MESSAGE() AS dehors;
-- ====
BEGIN TRY SELECT 1 / 0 AS x; END TRY BEGIN CATCH SELECT ERROR_NUMBER() AS n, ERROR_MESSAGE() AS m; END CATCH;
-- ====
BEGIN TRY DECLARE @x INT = CAST('abc' AS INT); END TRY BEGIN CATCH PRINT ERROR_MESSAGE(); END CATCH;
-- ====
BEGIN TRY SELECT * FROM PLUS_TARD; END TRY BEGIN CATCH PRINT 'attrapé'; END CATCH;
-- ====
BEGIN TRY
  PRINT 'a'
END TRY
PRINT 'b'
BEGIN CATCH
  PRINT 'c'
END CATCH;
-- ====
THROW 50001, N'Stock négatif interdit', 1;
PRINT 'jamais';
-- ====
PRINT 'a'
THROW 50001, N'x', 1;
-- ====
DECLARE @s INT = -1;
IF @s < 0
  THROW 50001, N'Stock négatif interdit', 1;
PRINT 'jamais';
-- ====
THROW 400, N'x', 1;
-- ====
THROW;
-- ====
BEGIN TRY
  THROW 50001, N'Aïe', 3;
END TRY
BEGIN CATCH
  PRINT CONCAT(ERROR_NUMBER(), ' ', ERROR_STATE(), ' ', ERROR_SEVERITY(), ' ', ERROR_LINE());
  THROW;
END CATCH;
PRINT 'jamais';
-- ====
BEGIN TRY
  INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Test', 1, 999);
END TRY
BEGIN CATCH
  THROW;
END CATCH;
-- ====
SELECT 1 / 0;
PRINT 'suite';
-- ====
SELECT CAST('abc' AS INT);
PRINT 'jamais';
-- ====
INSERT INTO CATEGORIE (idCategorie, libelle) VALUES (4, N'Cartes');
INSERT INTO CATEGORIE VALUES (5, N'Dés'), (6, N'Plis');
SELECT * FROM CATEGORIE ORDER BY idCategorie;
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', 2.555, 1);
SELECT SCOPE_IDENTITY() AS id;
SELECT * FROM JEU WHERE idJeu = SCOPE_IDENTITY();
-- ====
INSERT INTO JEU (titre, prix, idCategorie) OUTPUT inserted.idJeu, inserted.titre, inserted.stock VALUES (N'A', 1, 1), (N'B', 2, 2);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', 2, 1);
GO
SELECT SCOPE_IDENTITY() AS id;
-- ====
INSERT INTO JEU (idJeu, titre, prix, idCategorie) VALUES (9, N'Neuf', 2, 1);
PRINT 'suite';
-- ====
INSERT INTO JEU VALUES (9, N'Neuf', 2, 1, 1, NULL);
-- ====
INSERT INTO JEU VALUES (N'Neuf', 2, 1, 1, NULL);
SELECT * FROM JEU WHERE titre = N'Neuf';
-- ====
INSERT INTO JEU VALUES (N'Neuf', 2);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', 2);
-- ====
INSERT INTO JEU (titre, prix) VALUES (N'Neuf', 2, 1);
-- ====
INSERT INTO JEU (titre, prix, categorie) VALUES (N'Neuf', 2, 1);
-- ====
INSERT INTO JEU (titre, prix) VALUES (N'Neuf', 2);
PRINT 'suite';
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (NULL, 2, 1);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', -1, 1);
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', 1, 9);
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Bon', 1, 1);
SELECT idJeu, titre FROM JEU WHERE idJeu > 5;
-- ====
INSERT INTO CATEGORIE VALUES (1, N'Double');
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', 12345.6, 1);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', N'cher', 1);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', N'3.5', N'1');
SELECT prix FROM JEU WHERE titre = N'Neuf';
-- ====
INSERT INTO JEU (titre, prix, idCategorie, maker) VALUES (N'Neuf', 1, 1, N'un nom beaucoup trop long pour la colonne');
-- ====
INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-02-30');
-- ====
INSERT INTO LOUER (idJeu, debut) VALUES (1, 'demain');
-- ====
INSERT INTO LOUER (idJeu, debut, jours) VALUES (1, GETDATE(), DEFAULT);
SELECT * FROM LOUER WHERE idLoc > 3;
-- ====
INSERT INTO CATEGORIE (idCategorie, libelle) SELECT idJeu + 100, titre FROM JEU WHERE stock = 0;
SELECT * FROM CATEGORIE WHERE idCategorie > 100;
-- ====
INSERT INTO CATEGORIE (idCategorie, libelle) SELECT idJeu FROM JEU;
-- ====
INSERT CATEGORIE VALUES (7, 'Sans INTO');
-- ====
INSERT INTO CATEGORIE (idCategorie, libelle) VALUES (7, N'Point' virgule);
-- ====
SET IDENTITY_INSERT JEU ON;
INSERT INTO JEU (idJeu, titre, prix, idCategorie) VALUES (50, N'Forcé', 1, 1);
SET IDENTITY_INSERT JEU OFF;
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Suivant', 1, 1);
SELECT idJeu, titre FROM JEU WHERE idJeu > 5 ORDER BY idJeu;
-- ====
UPDATE JEU SET stock = stock - 1 WHERE stock > 0;
SELECT titre, stock FROM JEU ORDER BY idJeu;
-- ====
UPDATE JEU SET prix = prix * 1.1, stock += 2 WHERE idJeu = 1;
SELECT prix, stock FROM JEU WHERE idJeu = 1;
-- ====
UPDATE JEU SET prix = -1;
PRINT 'suite';
-- ====
UPDATE JEU SET idCategorie = 9 WHERE idJeu = 1;
-- ====
UPDATE JEU SET idJeu = 9 WHERE idJeu = 1;
-- ====
UPDATE JEU SET titre = NULL WHERE idJeu = 1;
-- ====
UPDATE JEU SET stock = 0 FROM JEU INNER JOIN CATEGORIE c ON c.idCategorie = JEU.idCategorie WHERE c.libelle = N'Famille';
SELECT titre, stock FROM JEU ORDER BY idJeu;
-- ====
UPDATE j SET j.prix = 1 FROM JEU j INNER JOIN LOUER l ON l.idJeu = j.idJeu;
SELECT titre, prix FROM JEU ORDER BY idJeu;
-- ====
UPDATE JEU SET stock = 8 OUTPUT deleted.stock AS avant, inserted.stock AS apres, inserted.titre WHERE idJeu = 1;
-- ====
UPDATE JEU stock = 1;
-- ====
UPDATE CATEGORIE SET idCategorie = 10 WHERE idCategorie = 1;
-- ====
DELETE FROM LOUER WHERE jours > 5;
SELECT COUNT(*) AS n FROM LOUER;
-- ====
DELETE FROM JEU WHERE idJeu = 1;
PRINT 'suite';
-- ====
DELETE JEU WHERE idJeu = 2;
DELETE FROM JEU WHERE idJeu = 999;
-- ====
DELETE FROM LOUER OUTPUT deleted.idLoc, deleted.debut WHERE idJeu = 3;
-- ====
DELETE l FROM LOUER l INNER JOIN JEU j ON j.idJeu = l.idJeu WHERE j.titre = N'Catan';
SELECT idLoc FROM LOUER;
-- ====
DELETE * FROM LOUER;
-- ====
TRUNCATE TABLE LOUER;
INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-01-01');
SELECT idLoc FROM LOUER;
-- ====
DELETE FROM LOUER;
INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-01-01');
SELECT idLoc FROM LOUER;
-- ====
TRUNCATE TABLE JEU;
-- ====
CREATE TABLE T (a INT PRIMARY KEY, b VARCHAR(3) UNIQUE, c INT DEFAULT 5 CHECK (c > 0));
INSERT INTO T (a, b) VALUES (1, 'a');
INSERT INTO T (a, b) VALUES (1, 'b');
INSERT INTO T (a, b) VALUES (2, 'A');
INSERT INTO T (a, b) VALUES (3, NULL);
INSERT INTO T (a, b) VALUES (4, NULL);
INSERT INTO T (a, b, c) VALUES (5, 'c', 0);
SELECT * FROM T ORDER BY a;
-- ====
CREATE TABLE JEU (a INT);
PRINT 'suite';
-- ====
CREATE TABLE T (a INT, a INT);
-- ====
CREATE TABLE T (a INT PRIMARY KEY, b INT PRIMARY KEY);
-- ====
CREATE TABLE T (a INT IDENTITY(1,1), b INT IDENTITY(1,1));
-- ====
CREATE TABLE T (a TEXTE, b INT);
-- ====
CREATE TABLE T (a INT, b VARCHAR(10) a INT);
-- ====
CREATE TABLE T (a INT,);
INSERT INTO T VALUES (1);
-- ====
CREATE TABLE T (a INT PRIMARY KEY;
-- ====
CREATE TABLE T (a INT AUTO_INCREMENT PRIMARY KEY);
-- ====
CREATE TABLE T (a INT, CONSTRAINT FK_T FOREIGN KEY (a) REFERENCES ABSENTE(id));
-- ====
CREATE TABLE T (a INT, CONSTRAINT FK_T FOREIGN KEY (a) REFERENCES JEU(stock));
-- ====
CREATE TABLE T (a INT, CONSTRAINT FK_T FOREIGN KEY (a) REFERENCES JEU(numero));
-- ====
CREATE TABLE T (a BIGINT, CONSTRAINT FK_T FOREIGN KEY (a) REFERENCES JEU(idJeu));
-- ====
CREATE TABLE T (a INT, CONSTRAINT FK_Jeu_Cat FOREIGN KEY (a) REFERENCES JEU(idJeu));
-- ====
CREATE TABLE MERE (id INT PRIMARY KEY);
CREATE TABLE FILLE (id INT PRIMARY KEY, idMere INT CONSTRAINT FK_F REFERENCES MERE(id) ON DELETE CASCADE);
CREATE TABLE NIECE (id INT PRIMARY KEY, idMere INT CONSTRAINT FK_N REFERENCES MERE(id) ON DELETE SET NULL);
INSERT INTO MERE VALUES (1), (2);
INSERT INTO FILLE VALUES (10, 1), (11, 1), (12, 2);
INSERT INTO NIECE VALUES (20, 1), (21, 2);
DELETE FROM MERE WHERE id = 1;
SELECT * FROM FILLE;
SELECT * FROM NIECE ORDER BY id;
DROP TABLE MERE;
-- ====
DROP TABLE CATEGORIE;
-- ====
DROP TABLE ABSENTE;
-- ====
DROP TABLE IF EXISTS ABSENTE;
DROP TABLE LOUER, JEU, CATEGORIE;
SELECT * FROM JEU;
-- ====
ALTER TABLE JEU ADD ajout DATE;
ALTER TABLE JEU ADD actif BIT NOT NULL DEFAULT 1;
GO
SELECT titre, ajout, actif FROM JEU ORDER BY idJeu;
-- ====
ALTER TABLE JEU ADD ajout DATE;
UPDATE JEU SET ajout = GETDATE();
-- ====
ALTER TABLE JEU ADD ajout DATE NOT NULL;
-- ====
ALTER TABLE JEU ADD COLUMN ajout DATE;
-- ====
ALTER TABLE JEU ADD note INT DEFAULT 5;
GO
SELECT titre, note FROM JEU WHERE idJeu = 1;
-- ====
ALTER TABLE JEU DROP COLUMN maker;
GO
SELECT * FROM JEU WHERE idJeu = 1;
-- ====
ALTER TABLE JEU DROP COLUMN prix;
-- ====
ALTER TABLE JEU DROP COLUMN stock;
-- ====
ALTER TABLE JEU DROP COLUMN absente;
-- ====
ALTER TABLE JEU DROP maker;
-- ====
ALTER TABLE JEU DROP CONSTRAINT CK_prix;
ALTER TABLE JEU DROP COLUMN prix;
-- ====
ALTER TABLE JEU DROP CONSTRAINT CK_absente;
-- ====
ALTER TABLE JEU ALTER COLUMN titre NVARCHAR(200);
ALTER TABLE JEU ALTER COLUMN maker NVARCHAR(3);
-- ====
ALTER TABLE JEU MODIFY titre NVARCHAR(200);
-- ====
ALTER TABLE JEU ALTER COLUMN prix DECIMAL(8,3);
-- ====
ALTER TABLE JEU ALTER COLUMN maker INT;
-- ====
ALTER TABLE JEU ALTER COLUMN maker NVARCHAR(20) NOT NULL;
-- ====
ALTER TABLE JEU ADD CONSTRAINT CK_stock CHECK (stock > 0);
-- ====
ALTER TABLE JEU ADD CONSTRAINT CK_stock CHECK (stock >= 0);
UPDATE JEU SET stock = stock - 5;
-- ====
ALTER TABLE JEU ADD CONSTRAINT UQ_titre UNIQUE (titre);
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'catan', 1, 1);
ALTER TABLE JEU ADD CONSTRAINT UQ_cat UNIQUE (idCategorie);
-- ====
ALTER TABLE JEU ADD CONSTRAINT DF_maker DEFAULT N'anonyme' FOR maker;
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Neuf', 1, 1);
SELECT maker FROM JEU WHERE titre = N'Neuf';
-- ====
ALTER TABLE ABSENTE ADD a INT;
-- ====
CREATE VIEW v AS SELECT j.titre, c.libelle FROM JEU j INNER JOIN CATEGORIE c ON j.idCategorie = c.idCategorie WHERE j.stock > 0;
GO
SELECT * FROM v ORDER BY titre;
UPDATE JEU SET stock = 0;
SELECT COUNT(*) FROM v;
DROP VIEW v;
-- ====
CREATE VIEW v AS SELECT titre, prix * 2 FROM JEU;
-- ====
CREATE VIEW v AS SELECT titre FROM JEU ORDER BY titre;
-- ====
CREATE VIEW v AS SELECT titre FROM JEU;
SELECT * FROM v;
-- ====
PRINT 'a';
CREATE VIEW v AS SELECT titre FROM JEU;
-- ====
CREATE VIEW v AS SELECT nom FROM JEU;
-- ====
CREATE INDEX IX_Titre ON JEU(titre);
CREATE UNIQUE INDEX IX_Cat ON CATEGORIE(libelle);
INSERT INTO CATEGORIE VALUES (9, N'famille');
CREATE INDEX IX_Titre ON JEU(titre);
PRINT 'suite';
-- ====
CREATE UNIQUE INDEX IX_Prix ON JEU(prix);
PRINT 'suite';
-- ====
CREATE CLUSTERED INDEX IX_C ON JEU(titre);
PRINT 'suite';
-- ====
CREATE INDEX IX_X ON JEU(absente);
PRINT 'suite';
-- ====
CREATE INDEX IX_Y ON ABSENTE(a);
PRINT 'suite';
-- ====
CREATE INDEX IX_Titre ON JEU(titre);
DROP INDEX IX_Titre ON JEU;
DROP INDEX IX_Titre ON JEU;
PRINT 'suite';
-- ====
CREATE NONCLUSTERED INDEX IX_Deux ON JEU(idCategorie, prix DESC) INCLUDE (titre);
SELECT titre FROM JEU WHERE idCategorie = 1 ORDER BY titre;
-- ====
BEGIN TRANSACTION;
UPDATE JEU SET stock = 100;
SELECT @@TRANCOUNT AS n;
ROLLBACK;
SELECT @@TRANCOUNT AS n, SUM(stock) AS s FROM JEU;
-- ====
BEGIN TRAN;
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Fantôme', 1, 1);
ROLLBACK;
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Réel', 1, 1);
SELECT idJeu, titre FROM JEU WHERE idJeu > 5;
-- ====
COMMIT;
PRINT 'suite';
-- ====
ROLLBACK;
-- ====
BEGIN TRAN; BEGIN TRAN; UPDATE JEU SET stock = 1; COMMIT; SELECT @@TRANCOUNT AS n; ROLLBACK; SELECT SUM(stock) AS s, @@TRANCOUNT AS n FROM JEU;
-- ====
BEGIN TRAN;
UPDATE JEU SET stock = 50 WHERE idJeu = 1;
INSERT INTO LOUER (idJeu, debut) VALUES (999, GETDATE());
COMMIT;
SELECT stock FROM JEU WHERE idJeu = 1;
-- ====
SET XACT_ABORT ON;
BEGIN TRAN;
UPDATE JEU SET stock = 50 WHERE idJeu = 1;
INSERT INTO LOUER (idJeu, debut) VALUES (999, GETDATE());
COMMIT;
PRINT 'jamais';
GO
SELECT stock, @@TRANCOUNT AS n FROM JEU WHERE idJeu = 1;
-- ====
BEGIN TRY
  BEGIN TRANSACTION;
  UPDATE JEU SET stock = 50 WHERE idJeu = 1;
  INSERT INTO LOUER (idJeu, debut) VALUES (999, GETDATE());
  COMMIT;
END TRY
BEGIN CATCH
  PRINT @@TRANCOUNT;
  IF @@TRANCOUNT > 0 ROLLBACK;
  THROW;
END CATCH;
GO
SELECT stock, @@TRANCOUNT AS n FROM JEU WHERE idJeu = 1;
-- ====
BEGIN TRAN;
UPDATE JEU SET stock = 50 WHERE idJeu = 1;
SELECT CAST('abc' AS INT);
GO
SELECT stock, @@TRANCOUNT AS n FROM JEU WHERE idJeu = 1;
-- ====
BEGIN TRAN;
UPDATE JEU SET stock = 50 WHERE idJeu = 1;
THROW 50001, N'Aïe', 1;
GO
SELECT stock, @@TRANCOUNT AS n FROM JEU WHERE idJeu = 1;
-- ====
BEGIN TRY
  BEGIN TRAN;
  UPDATE JEU SET stock = CAST('abc' AS INT) WHERE idJeu = 1;
  COMMIT;
END TRY
BEGIN CATCH
  PRINT XACT_STATE();
END CATCH;
GO
SELECT @@TRANCOUNT AS n;
-- ====
BEGIN TRAN;
GO
SELECT @@TRANCOUNT AS n;
CREATE TABLE T (a INT);
ROLLBACK;
SELECT * FROM T;
-- ====
CREATE TABLE JOURNAL (quoi NVARCHAR(20), idJeu INT, quand DATETIME2(0));
GO
CREATE TRIGGER trg_Louer ON LOUER AFTER INSERT AS
BEGIN
  SET NOCOUNT ON;
  INSERT INTO JOURNAL (quoi, idJeu, quand) SELECT N'location', idJeu, GETDATE() FROM inserted;
  UPDATE JEU SET stock = stock - 1 FROM JEU INNER JOIN inserted i ON JEU.idJeu = i.idJeu;
END;
GO
INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-01-15'), (3, '2027-01-15');
SELECT SCOPE_IDENTITY() AS id;
SELECT * FROM JOURNAL ORDER BY idJeu;
SELECT titre, stock FROM JEU ORDER BY idJeu;
GO
DISABLE TRIGGER trg_Louer ON LOUER;
INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-01-16');
SELECT COUNT(*) AS n FROM JOURNAL;
GO
ENABLE TRIGGER trg_Louer ON LOUER;
INSERT INTO LOUER (idJeu, debut) SELECT 1, '2027-01-17' WHERE 1 = 2;
DROP TRIGGER trg_Louer;
-- ====
CREATE TRIGGER trg ON JEU AFTER UPDATE AS
BEGIN
  SELECT d.stock AS avant, i.stock AS apres FROM inserted i INNER JOIN deleted d ON d.idJeu = i.idJeu;
END;
GO
UPDATE JEU SET stock = 7 WHERE idJeu = 1;
-- ====
CREATE TRIGGER trg ON JEU AFTER UPDATE AS UPDATE CATEGORIE SET libelle = libelle;
GO
UPDATE JEU SET stock = 7 WHERE idJeu = 1;
-- ====
CREATE TRIGGER trg ON JEU AFTER INSERT AS
BEGIN
  SET NOCOUNT ON;
  IF EXISTS (SELECT 1 FROM inserted WHERE prix > 100)
  BEGIN
    ROLLBACK;
    THROW 50002, N'Trop cher', 1;
  END
END;
GO
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Or', 500, 1);
PRINT 'jamais';
GO
SELECT COUNT(*) AS n FROM JEU;
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Cuivre', 5, 1);
-- ====
CREATE TRIGGER trg ON JEU AFTER INSERT AS THROW 50002, N'Non', 1;
GO
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Or', 500, 1);
PRINT 'jamais';
GO
SELECT COUNT(*) AS n FROM JEU;
-- ====
CREATE TRIGGER trg ON JEU AFTER DELETE AS ROLLBACK;
GO
DELETE FROM JEU WHERE idJeu = 2;
PRINT 'jamais';
GO
SELECT COUNT(*) AS n FROM JEU;
-- ====
CREATE TRIGGER trg ON JEU INSTEAD OF DELETE AS
BEGIN
  SET NOCOUNT ON;
  UPDATE JEU SET stock = 0 WHERE idJeu IN (SELECT idJeu FROM deleted);
END;
GO
DELETE FROM JEU WHERE idJeu = 1;
SELECT titre, stock FROM JEU WHERE idJeu = 1;
-- ====
CREATE TRIGGER trg ON JEU AFTER INSERT AS PRINT 'réveillé';
GO
INSERT INTO JEU (titre, prix, idCategorie) OUTPUT inserted.idJeu VALUES (N'Or', 5, 1);
-- ====
CREATE TRIGGER trg ON ABSENTE AFTER INSERT AS PRINT 'a';
-- ====
DROP TRIGGER absent;
-- ====
SELECT titre FROM JEU WHERE idCategorie = 1 UNION SELECT titre FROM JEU WHERE prix < 4 ORDER BY titre;
SELECT idCategorie FROM JEU UNION ALL SELECT idCategorie FROM CATEGORIE ORDER BY idCategorie;
SELECT idCategorie FROM CATEGORIE EXCEPT SELECT idCategorie FROM JEU;
SELECT idCategorie FROM CATEGORIE INTERSECT SELECT idCategorie FROM JEU ORDER BY idCategorie;
-- ====
SELECT titre, prix FROM JEU UNION SELECT libelle FROM CATEGORIE;
-- ====
SELECT titre FROM JEU UNION SELECT stock FROM JEU;
-- ====
SELECT titre FROM JEU ORDER BY titre UNION SELECT libelle FROM CATEGORIE;
-- ====
SELECT titre AS t FROM JEU UNION SELECT libelle FROM CATEGORIE ORDER BY libelle;
-- ====
CREATE TABLE STOCK (idJeu INT PRIMARY KEY, quantite INT);
INSERT INTO STOCK VALUES (1, 5), (2, 6);
GO
MERGE INTO STOCK AS cible
USING (SELECT 1 AS idJeu, 10 AS qte UNION ALL SELECT 9, 7) AS source
ON cible.idJeu = source.idJeu
WHEN MATCHED THEN UPDATE SET cible.quantite = cible.quantite + source.qte
WHEN NOT MATCHED THEN INSERT (idJeu, quantite) VALUES (source.idJeu, source.qte)
WHEN NOT MATCHED BY SOURCE THEN DELETE;
SELECT * FROM STOCK ORDER BY idJeu;
-- ====
CREATE TABLE STOCK (idJeu INT PRIMARY KEY, quantite INT);
INSERT INTO STOCK VALUES (1, 5), (2, 6);
DECLARE @id INT = 2, @q INT = 4;
MERGE INTO STOCK AS c USING (SELECT @id AS idJeu, @q AS qte) AS s ON c.idJeu = s.idJeu
WHEN MATCHED THEN UPDATE SET quantite = c.quantite + s.qte
WHEN NOT MATCHED THEN INSERT VALUES (s.idJeu, s.qte)
OUTPUT $action, inserted.idJeu, inserted.quantite, deleted.quantite AS avant;
-- ====
MERGE INTO CATEGORIE AS c USING (SELECT 1 AS id) AS s ON c.idCategorie = s.id WHEN MATCHED THEN UPDATE SET libelle = N'x'
-- ====
CREATE TABLE STOCK (idJeu INT PRIMARY KEY, quantite INT);
INSERT INTO STOCK VALUES (1, 5);
MERGE INTO STOCK AS c USING (VALUES (1, 1), (1, 2)) AS s(id, q) ON c.idJeu = s.id WHEN MATCHED THEN UPDATE SET quantite = s.q;
-- ====
CREATE PROCEDURE Louer1 @idJeu INT AS
BEGIN
  SET NOCOUNT ON;
  BEGIN TRY
    BEGIN TRANSACTION;
    IF (SELECT stock FROM JEU WHERE idJeu = @idJeu) <= 0
      THROW 50010, N'Stock de location épuisé', 1;
    INSERT INTO LOUER (idJeu, debut) VALUES (@idJeu, GETDATE());
    UPDATE JEU SET stock = stock - 1 WHERE idJeu = @idJeu;
    COMMIT;
  END TRY
  BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    THROW;
  END CATCH;
END;
GO
EXEC Louer1 1;
EXEC Louer1 @idJeu = 2;
PRINT 'jamais';
GO
EXEC Louer1 999;
GO
SELECT titre, stock FROM JEU ORDER BY idJeu;
SELECT COUNT(*) AS n FROM LOUER;
-- ====
CREATE PROCEDURE P AS BEGIN TRANSACTION;
GO
EXEC P;
PRINT @@TRANCOUNT;
ROLLBACK;
-- ====
CREATE PROCEDURE P AS BEGIN PRINT @@NESTLEVEL; END;
-- ====
CREATE PROCEDURE P AS BEGIN PRINT 'a'; EXEC P; END;
-- ====
USE absente;
-- ====
CREATE DATABASE ludotheque;
GO
USE ludotheque;
GO
CREATE TABLE T (a INT);
INSERT INTO T VALUES (1);
SELECT DB_NAME() AS base, a FROM T;
SELECT * FROM JEU;
-- ====
CREATE DATABASE ludotheque;
CREATE DATABASE ludotheque;
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'a', 1, 1); SELECT @@ROWCOUNT AS n;
UPDATE JEU SET stock = 1; SELECT @@ROWCOUNT AS n;
SELECT titre FROM JEU WHERE 1 = 2; SELECT @@ROWCOUNT AS n;
-- ====
INSERT INTO CATEGORIE VALUES (1, N'x'); SELECT @@ERROR AS e; SELECT @@ERROR AS e;
-- ====
SELECT STRING_AGG(titre, N', ') WITHIN GROUP (ORDER BY titre) AS l FROM JEU;
SELECT idCategorie, STRING_AGG(titre, '-') WITHIN GROUP (ORDER BY prix DESC, titre) AS l FROM JEU GROUP BY idCategorie ORDER BY idCategorie;
-- ====
SELECT TOP 3 titre, prix FROM dbo.JEU ORDER BY 2 DESC, 1;
SELECT titre FROM JEU ORDER BY 3;
-- ====
SELECT [titre] AS [Le titre], prix 'Le prix', Maker = maker FROM [JEU] WHERE idJeu = 1;
-- ====
select TITRE from jeu where IDJEU = 1;
-- ====
SELECT titre FROM JEU WHERE prix BETWEEN 3 AND 4 AND idCategorie IN (1, 2) AND NOT titre = N'Azul' ORDER BY titre;
SELECT titre FROM JEU WHERE (prix > 4 OR stock = 0) AND idCategorie = 1 ORDER BY titre;
SELECT titre FROM JEU WHERE debut > 1;
-- ====
SELECT titre FROM JEU WHERE prix > '4' ORDER BY titre;
SELECT idLoc FROM LOUER WHERE debut >= '2027-01-11';
SELECT idLoc FROM LOUER WHERE debut = '12 janvier';
-- ====
SELECT titre FROM JEU WHERE titre = 5;
-- ====
/* un mot
   sur deux lignes */ SELECT titre -- la fin
FROM JEU WHERE idJeu = 1;
-- ====
GO
SELECT 1 AS a
GO
GO
SELECT 2 AS b
-- ====
CREATE TABLE PATIENT (idPatient INT IDENTITY(1,1) PRIMARY KEY, nom NVARCHAR(30) NULL, fievre SMALLINT NOT NULL);
INSERT INTO PATIENT VALUES (N'Pépite', 41), (NULL, 32767);
GO
CREATE TRIGGER trg_Prendre ON PATIENT AFTER UPDATE AS
BEGIN
  SET NOCOUNT ON;
  UPDATE PATIENT SET fievre = fievre + (SELECT SUM(d.fievre - i.fievre) FROM deleted d INNER JOIN inserted i ON i.idPatient = d.idPatient) WHERE nom IS NULL;
END;
GO
UPDATE PATIENT SET fievre = 37 WHERE nom = N'Pépite';
PRINT 'suite';
GO
SELECT nom, fievre FROM PATIENT ORDER BY idPatient;
GO
BEGIN TRY
  UPDATE PATIENT SET fievre = 37 WHERE nom = N'Pépite';
END TRY
BEGIN CATCH
  PRINT ERROR_NUMBER();
  PRINT ERROR_MESSAGE();
  PRINT ERROR_LINE();
  PRINT @@TRANCOUNT;
END CATCH;
GO
SELECT nom, fievre FROM PATIENT ORDER BY idPatient;
ALTER TABLE PATIENT ALTER COLUMN fievre INT NOT NULL;
GO
UPDATE PATIENT SET fievre = 37 WHERE nom = N'Pépite';
SELECT nom, fievre FROM PATIENT ORDER BY idPatient;
-- ====
CREATE TABLE T (a SMALLINT CONSTRAINT CK_a CHECK (a > 0), b SMALLINT CONSTRAINT DF_b DEFAULT 1, c SMALLINT);
GO
ALTER TABLE T ALTER COLUMN c INT;
ALTER TABLE T ALTER COLUMN a INT;
PRINT 'suite';
GO
ALTER TABLE T ALTER COLUMN b INT;
-- ====
CREATE TABLE T (a SMALLINT);
INSERT INTO T VALUES (32767);
INSERT INTO T VALUES (32768);
UPDATE T SET a = a + 1;
SELECT a, a + 1 AS plus FROM T;
-- ====
CREATE TABLE T (a VARCHAR(10), b NVARCHAR(10), c VARCHAR);
INSERT INTO T (a, b) VALUES (N'Ιατρός', N'Ιατρός');
SELECT a, b, LEN(a) AS n FROM T;
SELECT COUNT(*) AS n FROM T WHERE a = '??????';
INSERT INTO T (c) VALUES ('ab');
-- ====
SELECT 33000 / 66000 AS a, 33000 / 66000.0 AS b, 33000 * 1.0 / 66000 AS c, CAST(33000 AS DECIMAL(9,2)) / 66000 AS d, CAST(33000 / 66000.0 AS DECIMAL(4,2)) AS e, SUM(stock) / COUNT(*) AS f, SUM(stock) * 1.0 / COUNT(*) AS g, CAST(SUM(stock) AS DECIMAL(9,2)) / COUNT(*) AS h FROM JEU;
-- ====
SELECT (SELECT SUM(stock) FROM JEU) / (SELECT COUNT(*) FROM LOUER) AS a, (SELECT SUM(stock) FROM JEU) * 1.0 / (SELECT COUNT(*) FROM LOUER) AS b;
-- ====
DECLARE @x = 5;
-- ====
DECLARE nb INT;
-- ====
DECLARE @nb INT; SET nb = 3;
-- ====
DECLARE @nb INT; SET @nb 3;
-- ====
DECLARE @nb INT = 3 PRINT @nb;
-- ====
DECLARE @i INT = 1; WHILE @i <= 3 DO PRINT @i;
-- ====
DECLARE @i INT = 1; WHILE @i <= 2 BEGIN PRINT @i; SET @i += 1; END WHILE;
-- ====
IF 1 = 1 PRINT 'a'; END IF;
-- ====
IF 1 = 2 PRINT 'a'; ELSE IF 1 = 1 PRINT 'b'; ELSE PRINT 'c';
-- ====
CREATE PROCEDURE P @a INT BEGIN PRINT @a; END;
-- ====
CREATE PROCEDURE P (@a INT, @b INT = 2) AS BEGIN PRINT @a + @b; END;
GO
EXEC P (1);
GO
EXEC P(1);
GO
EXEC P 1;
GO
CALL P(1);
GO
P 5
GO
EXEC P @a = 1, @c = 3;
GO
EXEC P @a = 1, 3;
GO
EXEC P 1, @b = 3;
GO
EXEC P a;
GO
EXEC P -3;
GO
EXEC P NULL;
-- ====
CREATE PROCEDURE P @a INT AS BEGIN IF @a < 0 BEGIN PRINT 'non'; RETURN; END; PRINT 'oui'; END;
GO
EXEC P -1; EXEC P 1;
DECLARE @r INT; EXEC @r = P 1; PRINT @r;
-- ====
CREATE PROCEDURE A AS BEGIN PRINT 'a'; EXEC B; PRINT 'fin a'; END;
GO
CREATE PROCEDURE B AS BEGIN PRINT 'b'; SELECT 1 / 0 AS x; PRINT 'fin b'; END;
GO
EXEC A;
-- ====
CREATE PROCEDURE B AS BEGIN PRINT 'b'; INSERT INTO LOUER (idJeu, debut) VALUES (999, '2027-01-01'); PRINT 'fin b'; END;
GO
CREATE PROCEDURE A AS BEGIN BEGIN TRY EXEC B; PRINT 'jamais'; END TRY BEGIN CATCH PRINT CONCAT('attrapé ligne ', ERROR_LINE()); END CATCH; PRINT 'fin a'; END;
GO
EXEC A;
-- ====
CREATE PROCEDURE B AS BEGIN THROW 50007, N'non', 1; END;
GO
EXEC B;
PRINT 'jamais';
-- ====
CREATE PROCEDURE B AS BEGIN SELECT * FROM ABSENTE; PRINT 'jamais'; END;
GO
BEGIN TRY EXEC B; END TRY BEGIN CATCH PRINT 'attrapé'; END CATCH;
-- ====
CREATE PROCEDURE B AS BEGIN ROLLBACK; END;
GO
BEGIN TRAN;
EXEC B;
PRINT @@TRANCOUNT;
-- ====
CREATE FUNCTION Total () RETURNS INT AS BEGIN DECLARE @t INT; SELECT @t = SUM(stock) FROM JEU; RETURN @t; END;
GO
SELECT dbo.Total() AS t;
IF dbo.Total() > 10 PRINT 'plus de dix';
GO
SELECT dbo.Total(1);
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN RETURN 10 / @x; END;
GO
SELECT dbo.F(2) AS a, dbo.F(3) AS b;
SELECT dbo.F(0);
SELECT dbo.F();
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN PRINT 'a'; RETURN 1; END;
-- ====
PRINT 'a';
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN RETURN 1; END;
-- ====
PRINT 'a';
CREATE TRIGGER trg ON JEU AFTER INSERT AS PRINT 'a';
-- ====
CREATE FUNCTION F (@x INT) RETURNS TABLE AS RETURN (SELECT titre FROM JEU ORDER BY titre);
-- ====
CREATE FUNCTION F (@x INT) AS BEGIN RETURN 1; END;
-- ====
CREATE TRIGGER trg AFTER INSERT ON JEU FOR EACH ROW BEGIN PRINT 'a'; END;
-- ====
CREATE TRIGGER trg ON JEU AFTER INSERT BEGIN PRINT 'a'; END;
-- ====
CREATE TRIGGER trg ON JEU AFTER INSERT AS SELECT nom FROM inserted;
-- ====
CREATE TRIGGER trg ON JEU BEFORE INSERT AS PRINT 'a';
-- ====
CREATE TRIGGER trg ON JEU AFTER INSERT, UPDATE, DELETE AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @i INT = (SELECT COUNT(*) FROM inserted), @d INT = (SELECT COUNT(*) FROM deleted);
  PRINT CONCAT(@i, ' ', @d);
END;
GO
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'x', 1, 1), (N'y', 1, 1);
UPDATE JEU SET stock = 1 WHERE prix = 1;
DELETE FROM JEU WHERE prix = 1;
UPDATE JEU SET stock = 1 WHERE prix = 999;
-- ====
SELECT * FROM inserted;
-- ====
START TRANSACTION;
-- ====
BEGIN;
UPDATE JEU SET stock = 1;
COMMIT;
-- ====
BEGIN TRANSACTION
UPDATE JEU SET stock = 1 WHERE idJeu = 1
COMMIT TRANSACTION
-- ====
BEGIN TRAN;
DELETE FROM LOUER;
IF @@ROWCOUNT > 2 ROLLBACK ELSE COMMIT;
SELECT COUNT(*) AS n FROM LOUER;
-- ====
BEGIN TRAN;
DELETE FROM LOUER;
GO
ROLLBACK;
GO
SELECT COUNT(*) AS n FROM LOUER;
-- ====
BEGIN TRY
  BEGIN TRAN;
  DELETE FROM LOUER;
  THROW 50001, N'Demi-tour', 1;
  COMMIT;
END TRY
BEGIN CATCH
  ROLLBACK;
  PRINT ERROR_MESSAGE();
END CATCH;
SELECT COUNT(*) AS n, @@TRANCOUNT AS t FROM LOUER;
-- ====
SET XACT_ABORT ON;
BEGIN TRY
  BEGIN TRAN;
  INSERT INTO LOUER (idJeu, debut) VALUES (999, GETDATE());
  COMMIT;
END TRY
BEGIN CATCH
  PRINT XACT_STATE();
  ROLLBACK;
END CATCH;
-- ====
MERGE INTO CATEGORIE AS c USING (SELECT 1 AS id) AS s ON c.idCategorie = s.id WHEN NOT MATCHED THEN UPDATE SET libelle = N'x';
-- ====
MERGE INTO CATEGORIE AS c USING (SELECT 1 AS id) AS s ON c.idCategorie = s.id WHEN MATCHED THEN INSERT VALUES (9, N'x');
-- ====
MERGE INTO CATEGORIE AS c USING (SELECT 1 AS id) AS s ON c.idCategorie = s.id WHEN MATCHED UPDATE SET libelle = N'x';
-- ====
MERGE INTO CATEGORIE AS c USING (SELECT 1 AS id, N'Un' AS l UNION SELECT 8, N'Huit') AS s ON c.idCategorie = s.id
WHEN MATCHED AND c.libelle = N'rien' THEN DELETE
WHEN MATCHED THEN UPDATE SET libelle = s.l
WHEN NOT MATCHED BY TARGET THEN INSERT (idCategorie, libelle) VALUES (s.id, s.l);
SELECT * FROM CATEGORIE ORDER BY idCategorie;
-- ====
IF EXISTS (SELECT 1 FROM CATEGORIE WHERE idCategorie = 8)
  UPDATE CATEGORIE SET libelle = N'Huit' WHERE idCategorie = 8;
ELSE
  INSERT INTO CATEGORIE VALUES (8, N'Huit');
SELECT libelle FROM CATEGORIE WHERE idCategorie = 8;
-- ====
ALTER TABLE JEU ADD a INT, b NVARCHAR(5) NULL;
GO
SELECT a, b FROM JEU WHERE idJeu = 1;
ALTER TABLE JEU DROP COLUMN a, b;
-- ====
ALTER TABLE JEU ADD CONSTRAINT FK_X FOREIGN KEY (stock) REFERENCES CATEGORIE(idCategorie);
-- ====
ALTER TABLE CATEGORIE ADD CONSTRAINT PK_Deux PRIMARY KEY (libelle);
-- ====
ALTER TABLE CATEGORIE ADD CONSTRAINT UQ_L UNIQUE (libelle);
ALTER TABLE CATEGORIE DROP CONSTRAINT UQ_L;
INSERT INTO CATEGORIE VALUES (9, N'Vide');
-- ====
CREATE TABLE T (a INT NULL PRIMARY KEY);
-- ====
CREATE TABLE T (a INT, b INT, CONSTRAINT PK_T PRIMARY KEY (a, b), CONSTRAINT CK_T CHECK (a < b));
INSERT INTO T VALUES (1, 2), (1, 3);
INSERT INTO T VALUES (1, 2);
INSERT INTO T VALUES (3, 2);
INSERT INTO T VALUES (NULL, 2);
-- ====
CREATE TABLE T (a INT IDENTITY(10,5) PRIMARY KEY, b INT);
INSERT INTO T (b) VALUES (1), (2);
INSERT INTO T DEFAULT VALUES;
SELECT * FROM T;
-- ====
CREATE TABLE T (a INT IDENTITY PRIMARY KEY, b NVARCHAR(10) DEFAULT N'rien', c DATETIME2(0) DEFAULT GETDATE(), d BIT DEFAULT 0);
INSERT INTO T (b) VALUES (N'un');
INSERT INTO T (d) VALUES (1);
SELECT * FROM T;
-- ====
CREATE TABLE T (nom NVARCHAR(10) UNIQUE NOT NULL, age INT CHECK (age BETWEEN 0 AND 150));
INSERT INTO T VALUES (N'a', 200);
INSERT INTO T VALUES (N'a', NULL);
INSERT INTO T VALUES (N'A ', 1);
-- ====
CREATE TABLE T (a INT REFERENCES JEU);
INSERT INTO T VALUES (999);
-- ====
CREATE TABLE T (id INT PRIMARY KEY, chef INT NULL CONSTRAINT FK_Chef REFERENCES T(id));
INSERT INTO T VALUES (1, NULL), (2, 1);
INSERT INTO T VALUES (3, 9);
DELETE FROM T WHERE id = 1;
SELECT e.id, c.id AS chef FROM T e LEFT JOIN T c ON c.id = e.chef ORDER BY e.id;
-- ====
SELECT titre, stock FROM JEU WHERE stock = (SELECT MAX(stock) FROM JEU);
SELECT idCategorie, MAX(prix) - MIN(prix) AS ecart FROM JEU GROUP BY idCategorie ORDER BY ecart DESC;
SELECT COUNT(*) AS n, SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END) AS vides FROM JEU;
-- ====
SELECT SUM(prix) AS s, AVG(stock) AS m, MAX(titre) AS t, COUNT(*) AS n FROM JEU WHERE prix > 999;
-- ====
SELECT titre, prix, SUM(prix) OVER (ORDER BY idJeu) AS cumul, COUNT(*) OVER () AS total, MAX(prix) OVER (PARTITION BY idCategorie) AS haut FROM JEU ORDER BY idJeu;
-- ====
SELECT titre, SUM(prix) OVER (ORDER BY idJeu ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS deux, FIRST_VALUE(titre) OVER (ORDER BY prix) AS premier FROM JEU ORDER BY idJeu;
-- ====
SELECT idCategorie, SUM(stock) AS s, SUM(SUM(stock)) OVER () AS tout FROM JEU GROUP BY idCategorie ORDER BY idCategorie;
-- ====
SELECT debut, DATEDIFF(day, debut, '2027-01-15') AS depuis, CASE WHEN DATEADD(day, jours, debut) < GETDATE() THEN N'en retard' ELSE N'à temps' END AS etat, CONVERT(NVARCHAR(10), DATEADD(day, jours, debut), 103) AS retour FROM LOUER ORDER BY debut;
-- ====
SELECT titre + ' ' + CAST(stock AS NVARCHAR(10)) + ' ' + CONVERT(NVARCHAR(10), GETDATE(), 103) AS etiquette FROM JEU WHERE idJeu = 1;
-- ====
SELECT DATEDIFF(debut, GETDATE()) FROM LOUER;
-- ====
SELECT DATEDIFF(day, debut) FROM LOUER;
-- ====
SELECT DATEADD(7, day, debut) FROM LOUER;
-- ====
SELECT NOW();
-- ====
SELECT GETDATE;
-- ====
SELECT TOP 2 * FROM JEU ORDER BY prix;
SELECT TOP 0 titre FROM JEU;
SELECT TOP titre FROM JEU;
-- ====
SELECT DISTINCT TOP 2 idCategorie, prix FROM JEU ORDER BY prix DESC;
-- ====
SELECT titre TOP 2 FROM JEU;
-- ====
SELECT titre FROM JEU FETCH NEXT 2 ROWS ONLY;
-- ====
SELECT titre FROM JEU ORDER BY titre FETCH NEXT 2 ROWS ONLY;
-- ====
SELECT titre FROM JEU ORDER BY titre OFFSET 2 FETCH NEXT 2 ROWS ONLY;
-- ====
SELECT titre FROM JEU ORDER BY titre OFFSET 1 ROW FETCH FIRST 1 ROW ONLY;
-- ====
SELECT libelle FROM CATEGORIE c WHERE NOT EXISTS (SELECT 1 FROM JEU j WHERE j.idCategorie = c.idCategorie);
SELECT libelle FROM CATEGORIE WHERE idCategorie NOT IN (SELECT idCategorie FROM JEU);
SELECT titre FROM JEU WHERE maker NOT IN (SELECT maker FROM JEU WHERE idJeu < 3);
-- ====
SELECT c.libelle, x.n FROM CATEGORIE c INNER JOIN (SELECT idCategorie, COUNT(*) AS n FROM JEU GROUP BY idCategorie) AS x ON x.idCategorie = c.idCategorie ORDER BY x.n;
-- ====
SELECT c.libelle, x.n FROM CATEGORIE c INNER JOIN (SELECT idCategorie, COUNT(*) FROM JEU GROUP BY idCategorie) AS x ON x.idCategorie = c.idCategorie;
-- ====
WITH x AS (SELECT titre, titre FROM JEU) SELECT * FROM x;
-- ====
WITH x (a, b) AS (SELECT titre, prix FROM JEU) SELECT a FROM x WHERE b > 4;
-- ====
WITH x AS (SELECT titre FROM JEU);
-- ====
INSERT INTO LOUER (idJeu, debut) SELECT TOP 1 idJeu, GETDATE() FROM JEU ORDER BY prix DESC;
SELECT idJeu, debut FROM LOUER WHERE idLoc = 4;
-- ====
INSERT INTO LOUER (idJeu, debut) VALUES (1, 2027-01-15);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Virgule', 3,5, 1);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Aujourd''hui', 3.5, 1), (N'Hier', 2, 1);
SELECT titre FROM JEU WHERE idJeu > 5 ORDER BY idJeu;
-- ====
INSERT INTO JEU (titre, prix, idCategorie) (N'Oubli', 3, 1);
-- ====
INSERT JEU SET titre = N'x';
-- ====
UPDATE JEU SET stock = stock + 1, stock = 2;
-- ====
UPDATE JEU WHERE idJeu = 1 SET stock = 1;
-- ====
UPDATE JEU SET stock = 1 AND prix = 2;
-- ====
UPDATE ABSENTE SET a = 1;
-- ====
UPDATE JEU SET absente = 1;
-- ====
UPDATE JEU SET prix = (SELECT AVG(prix) FROM JEU) WHERE prix < 3;
SELECT titre, prix FROM JEU ORDER BY titre;
-- ====
UPDATE JEU SET stock = CASE WHEN stock = 0 THEN 10 ELSE stock - 1 END;
SELECT titre, stock FROM JEU ORDER BY titre;
-- ====
DELETE FROM LOUER l WHERE l.idLoc = 1;
-- ====
DELETE FROM LOUER WHERE idJeu IN (SELECT idJeu FROM JEU WHERE titre = N'Catan');
SELECT COUNT(*) AS n FROM LOUER;
-- ====
DROP TABLE JEU, LOUER;
-- ====
DROP DATABASE absente;
-- ====
USE;
-- ====
SELECT @@VERSION AS v WHERE 1 = 2;
-- ====
PRINT N'Étape ' + 1;
-- ====
PRINT CONCAT(N'Étape ', 1, NULL, N'.'); PRINT 1 + 1; PRINT 5 / 2; PRINT 5 / 2.0; PRINT 1.10 * 2;
-- ====
PRINT (SELECT COUNT(*) FROM JEU);
-- ====
DECLARE @a DECIMAL(5,1) = 2.25, @b DECIMAL(5,2) = 7, @c FLOAT = 2.5, @d BIT = 1, @e NVARCHAR(3) = N'abcdef', @f INT = 2.9;
SELECT @a AS a, @b AS b, @c AS c, @d AS d, @e AS e, @f AS f;
PRINT @c;
-- ====
DECLARE @a INT, @b INT; SELECT @a = 1, @b = @a + 1; PRINT @b; SELECT @a = stock FROM JEU WHERE idJeu = 999; PRINT @a; SET @a = (SELECT stock FROM JEU WHERE idJeu = 999); PRINT ISNULL(@a, -1);
-- ====
DECLARE @a SMALLINT = 32767; SET @a = @a + 1; PRINT @a;
-- ====
DECLARE @t NVARCHAR(20) = N'x'; IF @t PRINT 'a';
-- ====
DECLARE @b BIT = 1; IF @b = 1 PRINT 'oui'; IF @b = 'true' PRINT 'encore';
-- ====
CREATE TABLE T (a INT, a INT);
PRINT 'suite';
-- ====
CREATE TABLE T (a INT IDENTITY, b INT IDENTITY);
PRINT 'suite';
-- ====
CREATE TABLE T (a INT PRIMARY KEY, b INT PRIMARY KEY);
PRINT 'suite';
-- ====
CREATE TABLE T (a INT REFERENCES ABSENTE(a));
PRINT 'suite';
-- ====
ALTER TABLE JEU ADD ajout DATE NOT NULL;
PRINT 'suite';
-- ====
ALTER TABLE ABSENTE ADD a INT;
PRINT 'suite';
-- ====
ALTER TABLE JEU DROP COLUMN absente;
PRINT 'suite';
-- ====
ALTER TABLE JEU DROP COLUMN prix;
PRINT 'suite';
-- ====
ALTER TABLE JEU DROP CONSTRAINT CK_absente;
PRINT 'suite';
-- ====
ALTER TABLE JEU ADD stock INT;
PRINT 'suite';
-- ====
ALTER TABLE JEU ADD CONSTRAINT CK_prix CHECK (prix < 100);
PRINT 'suite';
-- ====
ALTER TABLE JEU ADD CONSTRAINT CK_p CHECK (prix > 3);
PRINT 'suite';
-- ====
ALTER TABLE JEU ADD CONSTRAINT UQ_p UNIQUE (prix);
PRINT 'suite';
-- ====
ALTER TABLE JEU ADD CONSTRAINT FK_X FOREIGN KEY (stock) REFERENCES CATEGORIE(idCategorie);
PRINT 'suite';
-- ====
ALTER TABLE JEU ALTER COLUMN maker NVARCHAR(3);
PRINT 'suite';
-- ====
ALTER TABLE JEU ALTER COLUMN maker INT;
PRINT 'suite';
-- ====
ALTER TABLE JEU ALTER COLUMN maker NVARCHAR(20) NOT NULL;
PRINT 'suite';
-- ====
DROP TABLE CATEGORIE;
PRINT 'suite';
-- ====
DROP TABLE ABSENTE;
PRINT 'suite';
-- ====
DROP VIEW absente;
PRINT 'suite';
-- ====
DROP FUNCTION absente;
PRINT 'suite';
-- ====
DROP TRIGGER absent;
PRINT 'suite';
-- ====
TRUNCATE TABLE JEU;
PRINT 'suite';
-- ====
TRUNCATE TABLE ABSENTE;
PRINT 'suite';
-- ====
USE absente;
PRINT 'suite';
-- ====
DROP DATABASE absente;
PRINT 'suite';
-- ====
DISABLE TRIGGER absent ON JEU;
PRINT 'suite';
-- ====
DROP INDEX absent ON JEU;
PRINT 'suite';
-- ====
DROP PROCEDURE JEU;
PRINT 'suite';
-- ====
DROP TABLE JEU, ABSENTE;
PRINT 'suite';
-- ====
EXEC absente;
PRINT 'suite';
-- ====
INSERT INTO JEU (idJeu, titre, prix, idCategorie) VALUES (9, N'x', 1, 1);
PRINT 'suite';
-- ====
INSERT INTO CATEGORIE VALUES (1, N'x');
PRINT 'suite';
-- ====
INSERT INTO CATEGORIE VALUES ('un', N'x');
PRINT 'suite';
-- ====
INSERT INTO LOUER (idJeu, debut) VALUES (1, 'demain');
PRINT 'suite';
-- ====
SELECT (SELECT titre FROM JEU);
PRINT 'suite';
-- ====
DECLARE @x INT = 2147483647; SET @x = @x + 1;
PRINT 'suite';
-- ====
DECLARE @x INT = 'a';
PRINT 'suite';
-- ====
DECLARE @d DATE = 'demain';
PRINT 'suite';
-- ====
CREATE TABLE T (a INT);
CREATE TABLE T2 (a INT);
CREATE TABLE T (b INT);
CREATE TABLE T3 (a INT);
GO
SELECT * FROM T2;
GO
SELECT * FROM T3;
-- ====
CREATE TABLE T (a VARCHAR(20), b NVARCHAR(20));
INSERT INTO T VALUES (N'Λύχνος', N'Λύχνος'), (N'Ελπίδα αβγδε', N'x'), (N'čăşł ñ — œ', N'x'), ('Λύχνος', 'Λύχνος'), (N'🔥 ← ½', N'x');
SELECT a, b, LEN(b) AS n FROM T;
-- ====
IF 1 = 1 PRINT 'a'; END;
-- ====
IF 1 = 1 PRINT 'a' END
-- ====
CREATE PROCEDURE P (@a INT, @b INT = 2) AS BEGIN PRINT @a + @b; END;
GO
CALL P(1);
GO
CALL P 1;
GO
P 5
GO
EXEC P @a = 1, @c = 3;
GO
EXEC P @a = 1, 3;
GO
EXEC P 1, @b = 3;
GO
EXEC P a;
GO
EXEC P -3;
GO
EXEC P NULL;
GO
EXEC P @a;
GO
EXEC P @a = 1 @b = 2;
GO
EXEC P 1 2;
GO
EXEC P 1.7;
GO
EXEC P '4', @b = '5';
-- ====
DECLARE @n INT = 4;
EXEC ABSENTE @n + 1;
-- ====
CREATE PROCEDURE P @n INT OUTPUT AS SET @n = 7;
GO
DECLARE @x INT; EXEC P @x; SELECT @x AS sans; EXEC P @x OUTPUT; SELECT @x AS avec; EXEC P @n = @x OUT;
GO
DECLARE @x INT; EXEC P @x = @n OUTPUT;
GO
CREATE PROCEDURE Q @n INT AS SET @n = 7;
GO
DECLARE @x INT = 1; EXEC Q @x OUTPUT;
GO
EXEC P 5 OUTPUT;
-- ====
CREATE PROCEDURE P @a INT AS SELECT titre FROM JEU WHERE idJeu = @b;
-- ====
CREATE PROCEDURE P @a INT, @a INT AS PRINT 'a';
-- ====
CREATE PROCEDURE P @a INT = 3 AS BEGIN DECLARE @a INT; END;
-- ====
CREATE PROCEDURE P a INT AS PRINT a;
-- ====
CREATE PROCEDURE P @a AS PRINT 'a';
-- ====
CREATE PROCEDURE P AS;
-- ====
CREATE PROCEDURE P;
-- ====
CREATE PROC P AS PRINT 'court';
GO
EXEC P
EXEC P;
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN RETURN @x; END;
GO
PRINT dbo.F(3);
DECLARE @y INT = dbo.F(4) + 1; PRINT @y;
SELECT titre FROM JEU WHERE idJeu = dbo.F(1);
EXEC @y = F 9; PRINT @y;
GO
SELECT F(3);
GO
SELECT * FROM dbo.F(3);
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN SELECT 1; RETURN 1; END;
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS RETURN @x;
-- ====
CREATE FUNCTION F (@x INT) RETURN INT AS BEGIN RETURN @x; END;
-- ====
CREATE FUNCTION F @x INT RETURNS INT AS BEGIN RETURN @x; END;
-- ====
CREATE FUNCTION F (@id INT) RETURNS TABLE AS BEGIN RETURN (SELECT titre FROM JEU WHERE idCategorie = @id); END;
-- ====
CREATE FUNCTION F (@id INT) RETURNS TABLE AS RETURN SELECT titre FROM JEU WHERE idCategorie = @id;
GO
SELECT * FROM F(2) ORDER BY titre;
-- ====
CREATE VIEW v (a, b) AS SELECT titre, prix * 2 FROM JEU;
GO
SELECT a FROM v WHERE b > 9;
GO
SELECT titre FROM v;
GO
ALTER VIEW v AS SELECT titre FROM JEU WHERE stock = 0;
GO
SELECT * FROM v;
DROP VIEW v;
SELECT * FROM v;
-- ====
CREATE VIEW v AS (SELECT titre FROM JEU);
GO
SELECT COUNT(*) AS n FROM v;
-- ====
CREATE VIEW v SELECT titre FROM JEU;
-- ====
CREATE VIEW v AS SELECT titre, titre FROM JEU;
-- ====
CREATE VIEW v AS SELECT TOP 2 titre FROM JEU ORDER BY prix DESC;
GO
SELECT * FROM v;
-- ====
BEGIN TRY
  PRINT 1 / 0;
END TRY
BEGIN CATCH
END CATCH;
PRINT 'suite';
-- ====
BEGIN TRY
END TRY
BEGIN CATCH
  PRINT 'x';
END CATCH;
-- ====
BEGIN TRY
  PRINT 'a';
END TRY;
BEGIN CATCH
  PRINT 'x';
END CATCH;
-- ====
BEGIN TRY
  PRINT 'a';
BEGIN CATCH
  PRINT 'x';
END CATCH;
-- ====
BEGIN TRY
  PRINT 'a';
END
BEGIN CATCH
  PRINT 'x';
END;
-- ====
BEGIN TRY
  INSERT INTO CATEGORIE VALUES (1, N'x');
END TRY
BEGIN CATCH
  IF ERROR_NUMBER() = 2627 PRINT 'déjà là';
  ELSE THROW;
END CATCH;
-- ====
BEGIN TRY
  INSERT INTO CATEGORIE VALUES (1, N'x');
END TRY
BEGIN CATCH
  IF ERROR_NUMBER() = 547 PRINT 'lien';
  ELSE
    THROW;
END CATCH;
-- ====
BEGIN TRY
  BEGIN TRY
    THROW 50001, N'dedans', 1;
  END TRY
  BEGIN CATCH
    PRINT N'1 : ' + ERROR_MESSAGE();
    THROW 50002, N'dehors', 1;
  END CATCH;
END TRY
BEGIN CATCH
  PRINT N'2 : ' + ERROR_MESSAGE();
END CATCH;
-- ====
THROW 50001, 'sans N é', 1;
-- ====
THROW 50001 'x' 1;
-- ====
THROW 50001, N'x';
-- ====
THROW (50001, N'x', 1);
-- ====
DECLARE @m NVARCHAR(50) = CONCAT(N'Il manque ', 3); THROW 50001, @m, 1;
-- ====
THROW 50001, CONCAT(N'Il manque ', 3), 1;
-- ====
RAISERROR(N'x', 16, 1);
-- ====
CREATE TRIGGER trg ON JEU AFTER UPDATE AS
BEGIN
  SET NOCOUNT ON;
  IF UPDATE(prix) PRINT 'prix';
END;
-- ====
CREATE TRIGGER trg ON JEU AFTER UPDATE AS
BEGIN
  SET NOCOUNT ON;
  UPDATE JEU SET stock = stock + 1 WHERE idJeu IN (SELECT idJeu FROM inserted);
END;
GO
UPDATE JEU SET stock = 5 WHERE idJeu = 1;
SELECT stock FROM JEU WHERE idJeu = 1;
DISABLE TRIGGER ALL ON JEU;
UPDATE JEU SET stock = 5 WHERE idJeu = 1;
SELECT stock FROM JEU WHERE idJeu = 1;
-- ====
CREATE TRIGGER trg ON LOUER AFTER INSERT AS
BEGIN
  INSERT INTO CATEGORIE VALUES (1, N'x');
END;
GO
INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-01-15');
PRINT 'jamais';
GO
SELECT COUNT(*) AS n FROM LOUER;
GO
BEGIN TRAN;
UPDATE JEU SET stock = 77 WHERE idJeu = 1;
INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-01-15');
GO
SELECT @@TRANCOUNT AS n, stock FROM JEU WHERE idJeu = 1;
GO
BEGIN TRY
  INSERT INTO LOUER (idJeu, debut) VALUES (1, '2027-01-15');
END TRY
BEGIN CATCH
  PRINT CONCAT(ERROR_NUMBER(), ' ', @@TRANCOUNT);
END CATCH;
-- ====
CREATE TRIGGER trg ON LOUER AFTER INSERT AS
BEGIN
  DECLARE @id INT; SELECT @id = idJeu FROM inserted; PRINT CONCAT('jeu ', @id);
END;
GO
INSERT INTO LOUER (idJeu, debut) VALUES (3, '2027-01-15');
GO
CREATE TRIGGER trg2 ON LOUER AFTER INSERT AS PRINT 'deux';
GO
DISABLE TRIGGER trg ON LOUER;
INSERT INTO LOUER (idJeu, debut) VALUES (3, '2027-01-15');
ALTER TABLE LOUER DISABLE TRIGGER trg2;
INSERT INTO LOUER (idJeu, debut) VALUES (3, '2027-01-15');
ENABLE TRIGGER trg ON LOUER;
DELETE FROM LOUER;
INSERT INTO LOUER (idJeu, debut) VALUES (2, '2027-01-15');
-- ====
CREATE TRIGGER trg ON CATEGORIE INSTEAD OF INSERT AS
BEGIN
  SET NOCOUNT ON;
  INSERT INTO CATEGORIE (idCategorie, libelle) SELECT idCategorie, UPPER(libelle) FROM inserted;
END;
GO
INSERT INTO CATEGORIE VALUES (7, N'petit');
SELECT libelle FROM CATEGORIE WHERE idCategorie = 7;
-- ====
SELECT SUM(prix) AS total, COUNT(*) AS n FROM JEU HAVING COUNT(*) > 10;
-- ====
SELECT idCategorie, SUM(prix) FROM JEU GROUP BY idCategorie HAVING SUM(prix) > (SELECT AVG(prix) FROM JEU) ORDER BY SUM(prix) DESC;
-- ====
SELECT j.titre, SUM(l.jours) AS jours FROM JEU j LEFT JOIN LOUER l ON l.idJeu = j.idJeu GROUP BY j.idJeu, j.titre ORDER BY jours DESC, titre;
-- ====
SELECT titre, COUNT(l.idLoc) FROM JEU j LEFT JOIN LOUER l ON l.idJeu = j.idJeu GROUP BY titre HAVING COUNT(l.idLoc) = 0 ORDER BY titre;
-- ====
SELECT AVG(jours) AS a, AVG(jours * 1.0) AS b, AVG(CAST(jours AS DECIMAL(5,1))) AS c, SUM(jours) / 3 AS d, SUM(jours) / 3.0 AS e FROM LOUER;
-- ====
SELECT COUNT(DISTINCT maker) AS n, COUNT(ALL maker) AS m FROM JEU;
-- ====
SELECT titre, CASE WHEN prix >= 5 THEN 'cher' WHEN prix >= 4 THEN 'moyen' END AS g FROM JEU ORDER BY CASE WHEN titre = N'Go' THEN 0 ELSE 1 END, titre;
-- ====
SELECT titre FROM JEU ORDER BY LEN(titre), titre DESC;
SELECT titre AS t, prix FROM JEU ORDER BY t;
SELECT TOP 1 titre FROM JEU ORDER BY stock DESC, prix;
-- ====
SELECT LEN(N'Λύχνος') AS a, UPPER(N'λύχνος') AS b, REPLACE('??????', '?', '*') AS c, LEN('??????') AS d, REPLICATE(N'?', LEN(N'Λύχνος')) AS e;
-- ====
PRINT XACT_STATE();
SELECT XACT_STATE() AS x;
IF XACT_STATE() = 0 PRINT 'rien';
BEGIN TRAN; PRINT XACT_STATE(); COMMIT;
BEGIN TRY SELECT 1 / 0 AS x; END TRY BEGIN CATCH PRINT XACT_STATE(); END CATCH;
-- ====
SELECT dbo.ABSENTE(1);
-- ====
CREATE FUNCTION F (@x INT, @y INT = 3) RETURNS INT AS BEGIN RETURN @x + @y; END;
GO
SELECT dbo.F(1, DEFAULT) AS a;
SELECT dbo.F(1) AS a;
GO
SELECT dbo.F(1, 2, 3) AS a;
GO
SELECT dbo.F('x', 1) AS a;
-- ====
CREATE FUNCTION Part (@total INT, @combien INT) RETURNS DECIMAL(6,2) AS BEGIN RETURN @total / @combien; END;
GO
SELECT dbo.Part(33000, 66000) AS a, dbo.Part(10, 4) AS b;
GO
ALTER FUNCTION Part (@total INT, @combien INT) RETURNS DECIMAL(6,2) AS BEGIN RETURN @total * 1.0 / @combien; END;
GO
SELECT dbo.Part(33000, 66000) AS a, dbo.Part(10, 4) AS b;
DROP FUNCTION Part;
-- ====
CREATE PROCEDURE P AS
BEGIN
  SET NOCOUNT ON;
  UPDATE JEU SET stock = 1;
END;
GO
EXEC P;
UPDATE JEU SET stock = 2 WHERE idJeu = 1;
SET NOCOUNT ON;
UPDATE JEU SET stock = 3 WHERE idJeu = 1;
PRINT @@ROWCOUNT;
GO
UPDATE JEU SET stock = 4 WHERE idJeu = 1;
SET NOCOUNT OFF;
UPDATE JEU SET stock = 5 WHERE idJeu = 1;
-- ====
CREATE PROCEDURE P @x INT AS
BEGIN
  IF NOT EXISTS (SELECT 1 FROM JEU WHERE idJeu = @x)
  BEGIN
    DECLARE @m NVARCHAR(100) = CONCAT(N'Jeu ', @x, N' : inconnu');
    THROW 50003, @m, 1;
  END;
  SELECT titre FROM JEU WHERE idJeu = @x;
END;
GO
EXEC P 1;
EXEC P 77;
EXEC P 2;
-- ====
DECLARE @i INT = 0;
WHILE (SELECT SUM(stock) FROM JEU) > 10
BEGIN
  UPDATE JEU SET stock = stock - 1 WHERE stock > 0;
  SET @i = @i + 1;
END;
PRINT CONCAT(@i, N' tours');
-- ====
DECLARE @id INT, @t NVARCHAR(50);
SELECT TOP 1 @id = idJeu, @t = titre FROM JEU ORDER BY prix DESC;
PRINT CONCAT(@id, ' ', @t);
SELECT @t = titre FROM JEU ORDER BY prix;
PRINT @t;
-- ====
WITH x AS (SELECT idJeu, COUNT(*) AS n FROM LOUER GROUP BY idJeu), y AS (SELECT MAX(n) AS m FROM x)
SELECT j.titre, x.n FROM x INNER JOIN JEU j ON j.idJeu = x.idJeu WHERE x.n = (SELECT m FROM y);
-- ====
SELECT titre FROM JEU WHERE idJeu IN (SELECT idJeu FROM LOUER) EXCEPT SELECT titre FROM JEU WHERE stock > 3;
SELECT 1 AS a UNION SELECT 1 UNION ALL SELECT 1;
SELECT N'a' AS x, 1 AS n UNION ALL SELECT N'b', 2 ORDER BY n DESC;
-- ====
SELECT idCategorie FROM JEU UNION SELECT idCategorie, libelle FROM CATEGORIE;
-- ====
DELETE FROM CATEGORIE WHERE idCategorie = 3; DELETE FROM CATEGORIE WHERE idCategorie = 3;
-- ====
UPDATE JEU SET prix = prix + 0.005;
SELECT titre, prix FROM JEU ORDER BY idJeu;
-- ====
UPDATE JEU SET stock = 'beaucoup';
-- ====
UPDATE JEU SET stock = 2.9, prix = '3.456' WHERE idJeu = 1;
SELECT stock, prix FROM JEU WHERE idJeu = 1;
-- ====
CREATE FUNCTION F () RETURNS TABLE AS RETURN (SELECT 1 AS a);
GO
SELECT * FROM dbo.F();
-- ====
INSERT INTO JEU (titre, prix, idCategorie) OUTPUT idJeu, titre VALUES (N'Go', 1, 1);
-- ====
DELETE FROM JEU OUTPUT titre WHERE idJeu = 1;
-- ====
SELECT titre
FROM JEU
WHERE titre LIKE %a%;
-- ====
SELECT titre
FROM JEU
WHERE
  prix
  >
  AVG(prix);
-- ====
SELECT titre
FROM JEU
WHERE prix > 1
  AND ROW_NUMBER()
  OVER (ORDER BY prix) = 1;
-- ====
UPDATE JEU
SET prix = 1
WHERE prix >
  AVG(prix);
-- ====
SELECT titre, RANK() OVER (PARTITION idCategorie ORDER BY prix) AS r FROM JEU;
-- ====
SELECT titre, RANK() OVER (PARTITION ORDER BY prix) AS r FROM JEU;
-- ====
PRINT absente;
-- ====
PRINT CONCAT(N'a', j.titre);
-- ====
DECLARE @x INT = absente;
-- ====
DECLARE @x INT; SET @x = absente;
-- ====
DECLARE @x INT; SET @x = absente + 1;
-- ====
IF absente = 1 PRINT 'x';
-- ====
WHILE absente = 1 PRINT 'x';
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (Dixit, 1, 1);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Go', prix, 1);
-- ====
INSERT INTO JEU (titre, prix, idCategorie) VALUES (N'Go', 1, 1), (N'Uno', absente, 1);
-- ====
THROW 50001, absente, 1;
-- ====
CREATE FUNCTION F (@x INT) RETURNS INT AS BEGIN RETURN absente; END;
-- ====
ALTER TABLE JEU ADD prix INT NOT NULL;
-- ====
ALTER TABLE JEU ADD prix INT;
-- ====
ALTER TABLE JEU ALTER prix INT;
-- ====
ALTER TABLE JEU MODIFY prix INT;
-- ====
SELECT j.titre FROM JEU AS j LEFT CATEGORIE AS c ON c.idCategorie = j.idCategorie;
-- ====
SELECT j.titre FROM JEU j INNER CATEGORIE ON 1 = 1;
-- ====
SELECT j.titre FROM JEU j LEFT ON 1 = 1;
-- ====
THROW N'Non';
-- ====
CREATE DATABASE ludotheque;
GO
CREATE DATABASE ludotheque;
SELECT 1 AS a;
-- ====
USE master;
USE tempdb;
-- ====
MERGE INTO CATEGORIE AS c
USING (SELECT 1 AS id, N'a' AS l) AS s
ON c.idCategorie = s.id
WHEN MATCHED THEN
  UPDATE SET libelle = s.l
WHEN NOT MATCHED THEN
  INSERT (idCategorie, libelle) VALUES (s.id, s.l)
-- ====
MERGE INTO CATEGORIE AS c
USING (SELECT 1 AS id, N'a' AS l) AS s
ON c.idCategorie = s.id
WHEN MATCHED THEN
  UPDATE SET libelle = s.l

SELECT 1 AS a;
-- ====
MERGE INTO CATEGORIE AS c
USING (SELECT 1 AS id, N'a' AS l) AS s
ON c.idCategorie = s.id
WHEN
  MATCHED THEN
  INSERT (idCategorie, libelle) VALUES (s.id, s.l);
-- ====
MERGE INTO CATEGORIE AS c
USING (SELECT 1 AS id, N'a' AS l) AS s
ON c.idCategorie = s.id
WHEN NOT MATCHED THEN
  DELETE;
-- ====
CREATE TABLE E (n INT); INSERT INTO E VALUES (0.5), (1.9), (-1.9); SELECT n FROM E;
SELECT CAST(0.5 AS INT) AS a, CAST(-0.9 AS INT) AS b;
-- ====
SELECT titre, RANK() OVER (f) AS r FROM JEU;
-- ====
SELECT titre, SUM(prix) OVER (ORDER BY idJeu ROWS UNBOUNDED PRECEDING) AS r FROM JEU ORDER BY idJeu;
