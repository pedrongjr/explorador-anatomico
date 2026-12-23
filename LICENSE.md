# Licença dos modelos 3D

Os arquivos desta pasta (`*.glb`, `index.json`, `desc-pt.json`) são derivados do projeto
**Z-Anatomy** (https://www.z-anatomy.com, https://github.com/LluisV/Z-Anatomy),
licenciado sob **Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)**:
https://creativecommons.org/licenses/by-sa/4.0/deed.pt_BR

O Z-Anatomy, por sua vez, se baseia no **BodyParts3D**, © The Database Center for Life Science (DBCLS),
licenciado sob CC BY-SA 2.1 Japão. As descrições em `desc-pt.json` foram escritas em português com base nos resumos da Wikipedia
(CC BY-SA) reunidos pelo Z-Anatomy.

Alterações feitas aqui: conversão de FBX para glTF, redução de polígonos (meshoptimizer),
quantização e compressão, remoção do sistema genital, dos pelos pubianos e do cabelo para manter
o corpo neutro, revisão e padronização dos nomes em português, e extração de linhas centrais de órgãos para as animações de percurso.

Estes arquivos derivados são distribuídos sob a mesma licença CC BY-SA 4.0.

O arquivo `musculos.json` (origem, inserção, ação e inervação dos músculos) foi escrito para este
projeto com base na anatomia descritiva padrão; ele só usa os nomes das peças do Z-Anatomy para
ligar cada músculo às suas malhas.
