import { createClient } from '@supabase/supabase-js';
import jwt from 'jsonwebtoken';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Inicializa o cliente Supabase com a service role key (apenas no servidor)
const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

export default async function handler(req, res) {
  // Apenas POST é permitido
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, password, name, role, clientId } = req.body;

    // Validar entrada
    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verificar se o chamador é um manager (via JWT)
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const token = authHeader.substring(7);
    let decodedToken;
    try {
      decodedToken = jwt.decode(token);
      if (!decodedToken) {
        return res.status(401).json({ error: 'Invalid token' });
      }
    } catch (err) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Verificar se o usuário é um manager
    const { data: callerProfile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', decodedToken.sub)
      .single();

    if (!callerProfile || callerProfile.role !== 'manager') {
      return res.status(403).json({ error: 'Only managers can create users' });
    }

    // Criar o usuário no Auth
    const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        name,
        role
      }
    });

    if (authError) {
      return res.status(400).json({ error: authError.message });
    }

    // Atualizar o perfil com o código e nome
    const code = `${name.toUpperCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    const { error: profileError } = await supabase
      .from('profiles')
      .update({
        code,
        name,
        role
      })
      .eq('id', authUser.user.id);

    if (profileError) {
      return res.status(400).json({ error: profileError.message });
    }

    // Se for um cliente, vincular ao cliente
    if (role === 'client' && clientId) {
      const { error: accessError } = await supabase
        .from('client_access')
        .insert({
          profile_id: authUser.user.id,
          client_id: clientId
        });

      if (accessError) {
        return res.status(400).json({ error: accessError.message });
      }
    }

    return res.status(200).json({
      success: true,
      userId: authUser.user.id,
      code,
      email
    });
  } catch (error) {
    console.error('Error creating user:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
