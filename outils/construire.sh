#!/usr/bin/env bash
# Assemble les fichiers de src/ en une seule page, index.html. À lancer depuis la racine du dépôt après un changement.
set -e
perl -0777 -pe 's{\@\@([\w.]+)\@\@}{open my $h,"<:raw","src/$1" or die "src/$1 introuvable";local $/;my $t=<$h>;$t=~s/\s+$//;$t}ge' src/page.html > index.html
echo "index.html : $(wc -c < index.html) octets"
