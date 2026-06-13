// app.js
import { 
  db, collection, addDoc, doc, updateDoc, deleteDoc, query, where, orderBy, 
  limit, startAfter, getDocs, onSnapshot, serverTimestamp 
} from "./database.js";

// Core State Framework Architecture
const state = {
  activeUnsubscribeMatrix: null,
  isListening: false,
  recognitionEngineRef: null,
  isSubmittingLockout: false,
  currentUser: null, 
  editingPostId: null,
  
  // High-Performance Feed Layer State Vectors
  allFetchedPosts: [], // Local state synchronized memory cache array
  renderedStartIndex: 0,
  maxLiveDomNodes: 20,  // Dynamic window sliding limit threshold to keep memory flat
  lastVisibleDoc: null,
  isFetchingMore: false,
  hasMorePosts: true,
  scrollObserverRef: null,
  scrollListenerRef: null // Reference hook pointer for smooth bidirectional virtualization matching
};

// Generates a unique, cryptographically random salt token per user entry profile
function generateRandomSalt() {
  if (window.crypto && window.crypto.getRandomValues) {
    const secureBytes = new Uint8Array(16);
    window.crypto.getRandomValues(secureBytes);
    return Array.from(secureBytes).map(byteBlock => byteBlock.toString(16).padStart(2, '0')).join('');
  } else {
    // Math.random fallback strictly for non-secure local environments to prevent system crash
    return Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
  }
}

// Cypherpunk Client-Side Cryptographic Password Processing with Insecure Context Fallback Protection
async function hashSecureToken(plaintextSecret, userSalt) {
  const combinedSecretInput = plaintextSecret + userSalt;
  
  // Verify if Web Crypto layer is accessible (requires HTTPS or Localhost context)
  if (window.crypto && window.crypto.subtle) {
    const dataEncoder = new TextEncoder();
    const rawBytes = dataEncoder.encode(combinedSecretInput);
    const computingBuffer = await crypto.subtle.digest('SHA-256', rawBytes);
    const internalHashArray = Array.from(new Uint8Array(computingBuffer));
    return internalHashArray.map(byteBlock => byteBlock.toString(16).padStart(2, '0')).join('');
  } else {
    // Fallback translation vector for local file preview architectures/insecure contexts
    console.warn("Kinship Environment Alert: Cryptographic hardware layer missing (Non-HTTPS origin). Deploying seed matrix translation framework.");
    let allocationSeedHash = 0;
    for (let indexPointer = 0; indexPointer < combinedSecretInput.length; indexPointer++) {
      const structuralCharacterCode = combinedSecretInput.charCodeAt(indexPointer);
      allocationSeedHash = ((allocationSeedHash << 5) - allocationSeedHash) + structuralCharacterCode;
      allocationSeedHash |= 0; 
    }
    return "local_sandbox_hash_" + Math.abs(allocationSeedHash).toString(16);
  }
}

// Runtime Initialization
function initAuthSession() {
  const savedUser = localStorage.getItem('kinship_logged_user');
  if (savedUser) {
    state.currentUser = JSON.parse(savedUser);
    console.log("Secure Identity Context Restored:", state.currentUser.displayName);
  }
  renderAuthBar();
  buildMasterShellRouteStructure();
}

function renderAuthBar() {
  const container = document.getElementById('auth-status-container');
  if (!container) return;

  if (state.currentUser) {
    container.innerHTML = `
      <div class="user-profile-badge">
        <span class="user-name">✨ ${sanitize(state.currentUser.displayName)}</span>
        <button id="logout-trigger-btn" class="btn-secondary-sm">Disconnect</button>
      </div>
    `;
    document.getElementById('logout-trigger-btn')?.addEventListener('click', () => {
      localStorage.removeItem('kinship_logged_user');
      state.currentUser = null;
      renderAuthBar();
      buildMasterShellRouteStructure();
    });
  } else {
    container.innerHTML = `<a href="#dialogue" class="btn-primary-sm" style="text-decoration:none; display:inline-block;">Enter Space</a>`;
  }
}

function buildMasterShellRouteStructure() {
  const currentHashTarget = window.location.hash || '#home';
  const structuralRootNode = document.getElementById('shell-root');
  if (!structuralRootNode) return;

  document.querySelectorAll('.nav-link').forEach(linkNode => {
    if (linkNode.getAttribute('href') === currentHashTarget) {
      linkNode.classList.add('active');
    } else {
      linkNode.classList.remove('active');
    }
  });

  if (state.activeUnsubscribeMatrix) {
    state.activeUnsubscribeMatrix();
    state.activeUnsubscribeMatrix = null;
  }
  if (state.scrollObserverRef) {
    state.scrollObserverRef.disconnect();
    state.scrollObserverRef = null;
  }
  if (state.scrollListenerRef) {
    window.removeEventListener('scroll', state.scrollListenerRef);
    state.scrollListenerRef = null;
  }

  if (currentHashTarget === '#home') {
    structuralRootNode.innerHTML = `
      <section class="view home-view">
        <div class="hero-card">
          <h1>Welcome to Kinship</h1>
          <p class="subtitle">A space for conscious dialogue, intentional expression, and profound listening.</p>
          <div class="scrollable-manifesto">
            <p>Kinship is designed to break the cycle of modern hyper-reactive digital environments. Here, your attention is not a commodity, and your voice is treated as an intentional offering.</p>
            <p>Built upon principles of profound internal presence and mutual dignity, the network implements deliberate interaction mechanics. Every submission passes through an integration counter, encouraging moments of grounding before text is committed to the public sphere.</p>
            <p>To preserve space privacy and ensure historical relevance, our protocols naturally filter out legacy structures. Content over 30 days old naturally dissolves from the live query frame, keeping attention focused squarely within the living present.</p>
          </div>
          <a href="#dialogue" class="btn-primary" style="margin-top: 2rem;">Open Conversation Canvas</a>
        </div>
      </section>
    `;
  } 
  else if (currentHashTarget === '#dialogue') {
    structuralRootNode.innerHTML = `
      <section class="view dialogue-view">
        <h1>Pure Conversation</h1>
        <p class="subtitle">Take a long breath. Speak mindfully. Listen with unbroken presence.</p>
        
        <div class="dialogue-grid">
          <div class="input-panel">
            ${state.currentUser ? `
              <form id="mindful-dialogue-form">
                <h3 id="form-action-title" style="margin-bottom: 1.25rem; color: var(--color-primary); font-family: var(--font-serif); font-size:1.3rem;">Offer Reflections</h3>
                <div class="form-group">
                  <label>Identity Expression</label>
                  <input type="text" id="author-input" readonly value="${sanitize(state.currentUser.displayName)}" class="readonly-input">
                </div>
                
                <div class="form-group dictation-wrapper">
                  <label for="message-input">Attuned Offering</label>
                  <textarea id="message-input" required rows="5" placeholder="What is moving within you?..." maxlength="800"></textarea>
                  <button type="button" id="dictate-btn" class="btn-dictate">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/></svg>
                    <span>Dictate Mindfully</span>
                  </button>
                </div>

                <div class="form-actions-stack">
                  <button type="submit" id="submit-btn" class="btn-primary" style="width: 100%;">Project into Circle</button>
                  <button type="button" id="cancel-edit-btn" class="btn-secondary" style="width: 100%; display: none; margin-top: 0.5rem;">Cancel Amendment</button>
                </div>
                
                <div id="mindful-timer" class="timer-container">
                  <p style="font-size: 0.85rem; margin-bottom: 0.5rem; color: var(--color-text-muted); text-transform:uppercase; letter-spacing:0.05em;">Grounded integration active...</p>
                  <div id="timer-countdown" class="timer-circle">5</div>
                </div>
              </form>
            ` : `
              <div class="auth-gate-notice">
                <h4 style="font-family: var(--font-serif); font-size: 1.3rem; margin-bottom: 0.5rem;">Access Dialogue Space</h4>
                <p style="font-size:0.9rem; margin-bottom:1.5rem; color:var(--color-text-muted);">Provide your identity credentials. If this profile is unmatched locally, it will be mapped into existence securely.</p>
                <form id="custom-auth-form">
                  <div class="form-group">
                    <label for="auth-nickname">Identity Token (Nickname)</label>
                    <input type="text" id="auth-nickname" required placeholder="e.g. SeekingPresence" autocomplete="username">
                  </div>
                  <div class="form-group">
                    <label for="auth-password">Security Access Key (Password)</label>
                    <input type="password" id="auth-password" required placeholder="••••••••" autocomplete="current-password">
                  </div>
                  <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1.5rem;">
                    <button type="submit" id="btn-login-action" class="btn-primary" style="width:100%;">Sign In</button>
                    <button type="button" id="btn-register-action" class="btn-secondary" style="width:100%; text-align:center;">Create Fresh Profile</button>
                  </div>
                </form>
              </div>
            `}
          </div>
          
          <div class="feed-panel-container">
            <div class="feed-panel" id="dialogue-feed">
              <div class="empty-state" id="initial-loading-state">Synchronizing local circle network nodes...</div>
            </div>
            <div id="infinite-scroll-trigger" style="height: 30px; margin-top: 15px;"></div>
          </div>
        </div>
      </section>
    `;

    if (state.currentUser) {
      registerLocalUIEventHandlers();
    } else {
      registerAuthFormHandlers();
    }
    
    state.allFetchedPosts = [];
    state.renderedStartIndex = 0;
    state.lastVisibleDoc = null;
    state.hasMorePosts = true;
    initializeReactiveSyncPipelines();
  } 
  else if (currentHashTarget === '#about') {
    structuralRootNode.innerHTML = `
      <section class="view about-view">
        <div class="philosophy-content">
          <h1>The Principles of Kinship</h1>
          <p class="subtitle">Ekinship Core Protocol Metrics</p>
          
          <div class="academic-body-text">
            <p>Kinship acts as a decentralized architecture optimized to facilitate true clarity of mind. It strips away traditional platform gamification infrastructure—such as numeric likes, public metrics tracking loops, or endless threaded nesting architectures—to ensure true human interaction parameters stay unaltered.</p>
            
            <div class="campus-rules-box">
              <h3>Community Framework Bounds</h3>
              <ul>
                <li>Communicate with gentle sweetness</li>
                <li>Operate via expansive clear compassion</li>
                <li>Avoid systemic analytical criticism of profiles</li>
              </ul>
            </div>

            <p>To contact support groups or request technical verification assets, you are invited to link directly via the primary operational clearinghouse networks or connect directly via administration channels at <a href="mailto:rs.htd@proton.me" style="color:var(--color-accent); font-weight:500;">rs.htd@proton.me</a>.</p>
          </div>
        </div>
      </section>
    `;
  }
}

function registerAuthFormHandlers() {
  const form = document.getElementById('custom-auth-form');
  const regBtn = document.getElementById('btn-register-action');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nickname = document.getElementById('auth-nickname').value.trim();
    const password = document.getElementById('auth-password').value;

    if (!nickname || !password) return;

    try {
      const userSearchQuery = query(collection(db, "users"), where("nickname", "==", nickname));
      const documentSnapshotResult = await getDocs(userSearchQuery);

      if (documentSnapshotResult.empty) {
        alert("Account profile mapping undiscovered. If you are a new arrival, initialize 'Create Fresh Profile'.");
        return;
      }

      let matchedIdentityToken = null;
      for (const recordDoc of documentSnapshotResult.docs) {
        const profileData = recordDoc.data();
        const localizedSaltValue = profileData.salt || "kinship_platform_salt_vector_2026";
        const computedVerificationHash = await hashSecureToken(password, localizedSaltValue);
        
        if (profileData.password === computedVerificationHash) {
          matchedIdentityToken = { uid: recordDoc.id, displayName: profileData.nickname };
          break;
        }
      }

      if (matchedIdentityToken) {
        localStorage.setItem('kinship_logged_user', JSON.stringify(matchedIdentityToken));
        state.currentUser = matchedIdentityToken;
        renderAuthBar();
        buildMasterShellRouteStructure();
      } else {
        alert("Cryptographic mismatch detected. Verify credential structure entry parameters.");
      }
    } catch (err) {
      console.error(err);
      alert("Authentication transaction processing failure occurred: " + err.message);
    }
  });

  regBtn?.addEventListener('click', async (e) => {
    e.preventDefault();
    const nickname = document.getElementById('auth-nickname').value.trim();
    const password = document.getElementById('auth-password').value;

    if (!nickname || password.length < 4) {
      alert("Please ensure identity nickname token is assigned and verification sequence spans >= 4 indicators.");
      return;
    }

    try {
      const userSearchQuery = query(collection(db, "users"), where("nickname", "==", nickname));
      const checkingSnapshot = await getDocs(userSearchQuery);

      if (!checkingSnapshot.empty) {
        alert("Identity mapping signature token already reserved inside active namespace layer.");
        return;
      }

      const localizedFreshSalt = generateRandomSalt();
      const encryptedSecretValue = await hashSecureToken(password, localizedFreshSalt);
      
      const insertedDocumentReference = await addDoc(collection(db, "users"), { 
        nickname, 
        password: encryptedSecretValue, 
        salt: localizedFreshSalt,
        createdAt: serverTimestamp() 
      });
      
      const freshlyBuiltUserContext = { uid: insertedDocumentReference.id, displayName: nickname };
      localStorage.setItem('kinship_logged_user', JSON.stringify(freshlyBuiltUserContext));
      state.currentUser = freshlyBuiltUserContext;
      
      renderAuthBar();
      buildMasterShellRouteStructure();
    } catch (err) {
      console.error(err);
      // Appended explicit string error parsing so Cloud database permissions faults can be tracked instantly
      alert("Initialization of account structural frame mapping failed: " + err.message);
    }
  });
}

function registerLocalUIEventHandlers() {
  const dynamicFormElement = document.getElementById('mindful-dialogue-form');
  const dynamicDictationElement = document.getElementById('dictate-btn');
  const cancelEditBtn = document.getElementById('cancel-edit-btn');

  dynamicFormElement?.addEventListener('submit', handleConsciousSubmissionRequest);
  dynamicDictationElement?.addEventListener('click', dictateSystemTrigger);
  cancelEditBtn?.addEventListener('click', resetFormContextState);
}

function processPostTemplateCompilation(postDataId, payload) {
  const secureAuthorToken = sanitize(payload.author || 'Anonymous Seeker');
  const secureMessageToken = sanitize(payload.message || '');
  const isOwner = state.currentUser && payload.userId === state.currentUser.uid;
  
  let parsingTimestampString = 'Now';
  if (payload.createdAt?.toDate) {
    parsingTimestampString = payload.createdAt.toDate().toLocaleTimeString([], {
      hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric'
    });
  }

  return `
    <div class="post-card" data-id="${postDataId}">
      <div class="post-header">
        <span class="post-author">${secureAuthorToken}</span>
        <span class="post-time">${parsingTimestampString}</span>
      </div>
      <div class="post-body">${secureMessageToken}</div>
      ${isOwner ? `
        <div class="post-control-panel">
          <button class="btn-action-edit" data-id="${postDataId}" data-msg="${secureMessageToken}">Amend</button>
          <button class="btn-action-delete" data-id="${postDataId}" title="Dissolve Offering" aria-label="Delete">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            <span>Dissolve</span>
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

function executeVirtualFeedRenderProcess() {
  const dynamicFeedContainerNode = document.getElementById('dialogue-feed');
  if (!dynamicFeedContainerNode) return;

  if (state.allFetchedPosts.length === 0) {
    dynamicFeedContainerNode.innerHTML = `<div class="empty-state">The circle is clear. Bring your conscious presence forward.</div>`;
    return;
  }

  const activeWorkingSlice = state.allFetchedPosts.slice(
    state.renderedStartIndex, 
    state.renderedStartIndex + state.maxLiveDomNodes
  );

  const estimatedCardPixelHeight = 150; 
  const topSpacerHeight = state.renderedStartIndex * estimatedCardPixelHeight;
  const trailingCount = state.allFetchedPosts.length - (state.renderedStartIndex + activeWorkingSlice.length);
  const bottomSpacerHeight = Math.max(0, trailingCount) * estimatedCardPixelHeight;

  let markupBuffer = `<div class="v-top-spacer" style="height: ${topSpacerHeight}px; width: 100%;"></div>`;
  activeWorkingSlice.forEach(item => {
    markupBuffer += processPostTemplateCompilation(item.id, item.data);
  });
  markupBuffer += `<div class="v-bottom-spacer" style="height: ${bottomSpacerHeight}px; width: 100%;"></div>`;

  dynamicFeedContainerNode.innerHTML = markupBuffer;
  attachPostControlListeners();
}

function handleScrollVirtualization() {
  if (state.allFetchedPosts.length <= state.maxLiveDomNodes) return;

  const currentScrollY = window.scrollY || document.documentElement.scrollTop;
  const maximumTrackableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollRatioPosition = maximumTrackableHeight > 0 ? currentScrollY / maximumTrackableHeight : 0;
  
  const targetEndLimitIndex = state.allFetchedPosts.length - state.maxLiveDomNodes;
  const calculatedSliceStart = Math.floor(scrollRatioPosition * targetEndLimitIndex);
  
  if (Math.abs(state.renderedStartIndex - calculatedSliceStart) > 1) {
    state.renderedStartIndex = Math.min(targetEndLimitIndex, Math.max(0, calculatedSliceStart));
    executeVirtualFeedRenderProcess();
  }
}

function initializeReactiveSyncPipelines() {
  const dynamicFeedContainerNode = document.getElementById('dialogue-feed');
  if (!dynamicFeedContainerNode) return;

  try {
    const rollingThirtyDaysAgoTimestamp = new Date();
    rollingThirtyDaysAgoTimestamp.setDate(rollingThirtyDaysAgoTimestamp.getDate() - 30);

    const initialReactiveQueryConstraints = query(
      collection(db, "posts"), 
      where("createdAt", ">=", rollingThirtyDaysAgoTimestamp),
      orderBy("createdAt", "desc"), 
      limit(15)
    );
    
    state.activeUnsubscribeMatrix = onSnapshot(initialReactiveQueryConstraints, (incomingSnapshotVector) => {
      document.getElementById('initial-loading-state')?.remove();

      const transientSnapshotList = [];
      incomingSnapshotVector.forEach((docNode) => {
        transientSnapshotList.push({ id: docNode.id, data: docNode.data() });
      });

      state.allFetchedPosts = transientSnapshotList;
      
      if (incomingSnapshotVector.docs.length > 0) {
        state.lastVisibleDoc = incomingSnapshotVector.docs[incomingSnapshotVector.docs.length - 1];
        setupInfiniteScrollObserver();
      } else {
        state.hasMorePosts = false;
      }
      
      if (!state.scrollListenerRef) {
        state.scrollListenerRef = handleScrollVirtualization;
        window.addEventListener('scroll', state.scrollListenerRef);
      }
      
      executeVirtualFeedRenderProcess();
    }, (err) => {
      console.error("Network synchronization pipeline disrupted: ", err);
    });
  } catch (ex) {
    console.error(ex);
  }
}

function setupInfiniteScrollObserver() {
  const triggerNode = document.getElementById('infinite-scroll-trigger');
  if (!triggerNode) return;

  if (state.scrollObserverRef) state.scrollObserverRef.disconnect();

  state.scrollObserverRef = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      loadMorePosts();
    }
  }, { rootMargin: '150px' });

  state.scrollObserverRef.observe(triggerNode);
}

async function loadMorePosts() {
  if (state.isFetchingMore || !state.hasMorePosts || !state.lastVisibleDoc) return;
  state.isFetchingMore = true;

  try {
    const rollingThirtyDaysAgoTimestamp = new Date();
    rollingThirtyDaysAgoTimestamp.setDate(rollingThirtyDaysAgoTimestamp.getDate() - 30);

    const nextQuery = query(
      collection(db, "posts"), 
      where("createdAt", ">=", rollingThirtyDaysAgoTimestamp),
      orderBy("createdAt", "desc"), 
      startAfter(state.lastVisibleDoc), 
      limit(15)
    );
    
    const snapshot = await getDocs(nextQuery);

    if (snapshot.empty) {
      state.hasMorePosts = false;
    } else {
      snapshot.forEach(doc => {
        if (!state.allFetchedPosts.some(p => p.id === doc.id)) {
          state.allFetchedPosts.push({ id: doc.id, data: doc.data() });
        }
      });
      
      state.lastVisibleDoc = snapshot.docs[snapshot.docs.length - 1];
      
      if (state.allFetchedPosts.length > state.maxLiveDomNodes) {
        const currentScrollY = window.scrollY || document.documentElement.scrollTop;
        const maximumTrackableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollRatioPosition = maximumTrackableHeight > 0 ? currentScrollY / maximumTrackableHeight : 1;
        const targetEndLimitIndex = state.allFetchedPosts.length - state.maxLiveDomNodes;
        state.renderedStartIndex = Math.floor(scrollRatioPosition * targetEndLimitIndex);
      }
      
      executeVirtualFeedRenderProcess();
    }
  } catch (err) {
    console.error("Pagination dynamic stream pipeline load fault:", err);
  } finally {
    state.isFetchingMore = false;
  }
}

function attachPostControlListeners() {
  document.querySelectorAll('.btn-action-edit').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetId = e.currentTarget.getAttribute('data-id');
      const textToEdit = e.currentTarget.getAttribute('data-msg');
      initiateAmendmentContext(targetId, textToEdit);
    });
  });

  document.querySelectorAll('.btn-action-delete').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const targetId = e.currentTarget.getAttribute('data-id');
      if (confirm("Are you sure you want to permanently dissolve this offering from the circle?")) {
        try {
          await deleteDoc(doc(db, "posts", targetId));
          state.allFetchedPosts = state.allFetchedPosts.filter(p => p.id !== targetId);
          executeVirtualFeedRenderProcess();
          if (state.editingPostId === targetId) resetFormContextState();
        } catch (err) {
          console.error("Deletion transaction rejected by backend structural boundaries:", err);
        }
      }
    });
  });
}

function initiateAmendmentContext(id, content) {
  state.editingPostId = id;
  const messageInputNode = document.getElementById('message-input');
  const formTitle = document.getElementById('form-action-title');
  const submitBtn = document.getElementById('submit-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');

  if (messageInputNode && formTitle && submitBtn && cancelBtn) {
    messageInputNode.value = content;
    formTitle.innerText = "Amend Your Offering";
    submitBtn.innerText = "Commit Amendment";
    cancelBtn.style.display = 'block';
    messageInputNode.focus();
  }
}

function resetFormContextState() {
  state.editingPostId = null;
  const messageInputNode = document.getElementById('message-input');
  const formTitle = document.getElementById('form-action-title');
  const submitBtn = document.getElementById('submit-btn');
  const cancelBtn = document.getElementById('cancel-edit-btn');

  if (messageInputNode && formTitle && submitBtn && cancelBtn) {
    messageInputNode.value = '';
    formTitle.innerText = "Offer Reflections";
    submitBtn.innerText = "Project into Circle";
    cancelBtn.style.display = 'none';
  }
}

async function handleConsciousSubmissionRequest(submissionEvent) {
  submissionEvent.preventDefault();
  if (state.isSubmittingLockout || !state.currentUser) return;

  const messageInputNode = document.getElementById('message-input');
  const actionButtonTriggerNode = document.getElementById('submit-btn');
  const presentationTimerOverlayNode = document.getElementById('mindful-timer');
  const counterValueLabelNode = document.getElementById('timer-countdown');

  if (!messageInputNode || !actionButtonTriggerNode || !presentationTimerOverlayNode || !counterValueLabelNode) return;
  const trimmedMessageValue = messageInputNode.value.trim();
  if (!trimmedMessageValue) return;

  state.isSubmittingLockout = true;
  actionButtonTriggerNode.disabled = true;
  messageInputNode.disabled = true;
  presentationTimerOverlayNode.style.display = 'block';

  let remainingPauseTicks = 5;
  counterValueLabelNode.innerText = remainingPauseTicks;

  const pacingTimerIntervalThread = setInterval(async () => {
    remainingPauseTicks--;
    counterValueLabelNode.innerText = remainingPauseTicks;

    if (remainingPauseTicks <= 0) {
      clearInterval(pacingTimerIntervalThread);
      
      try {
        if (state.editingPostId) {
          await updateDoc(doc(db, "posts", state.editingPostId), {
            message: trimmedMessageValue,
            updatedAt: serverTimestamp()
          });
          resetFormContextState();
        } else {
          await addDoc(collection(db, "posts"), {
            author: state.currentUser.displayName,
            userId: state.currentUser.uid,
            message: trimmedMessageValue,
            createdAt: serverTimestamp()
          });
          messageInputNode.value = '';
        }
      } catch (firestoreWriteFault) {
        console.error(firestoreWriteFault);
      } finally {
        state.isSubmittingLockout = false;
        actionButtonTriggerNode.disabled = false;
        messageInputNode.disabled = false;
        presentationTimerOverlayNode.style.display = 'none';
      }
    }
  }, 1000);
}

function dictateSystemTrigger() {
  const actionButtonRef = document.getElementById('dictate-btn');
  const displayInputNodeRef = document.getElementById('message-input');
  if (!actionButtonRef || !displayInputNodeRef) return;

  const VendorSourcedSpeechInterface = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!VendorSourcedSpeechInterface) {
    alert("Speech input modules are unsupported inside this browser runtime layout context.");
    return;
  }

  if (state.isListening) {
    if (state.recognitionEngineRef) state.recognitionEngineRef.stop();
    return;
  }

  try {
    state.recognitionEngineRef = new VendorSourcedSpeechInterface();
    state.recognitionEngineRef.continuous = false;
    state.recognitionEngineRef.interimResults = false;
    state.recognitionEngineRef.lang = 'en-US';

    state.recognitionEngineRef.onstart = () => {
      state.isListening = true;
      actionButtonRef.classList.add('listening');
      actionButtonRef.querySelector('span').innerText = "Attuning to voice...";
    };

    state.recognitionEngineRef.onerror = () => releaseAcousticStateTracks(actionButtonRef);
    state.recognitionEngineRef.onend = () => releaseAcousticStateTracks(actionButtonRef);
    state.recognitionEngineRef.onresult = (token) => {
      const parsedAudioString = token.results[0][0].transcript;
      if (parsedAudioString) {
        const base = displayInputNodeRef.value.trim();
        displayInputNodeRef.value = base ? `${base} ${parsedAudioString}` : parsedAudioString;
      }
    };
    state.recognitionEngineRef.start();
  } catch (err) {
    console.error(err);
    releaseAcousticStateTracks(actionButtonRef);
  }
}

function releaseAcousticStateTracks(el) {
  state.isListening = false;
  if (el) {
    el.classList.remove('listening');
    el.querySelector('span').innerText = "Dictate Mindfully";
  }
}

function sanitize(str) {
  return str.replace(/[&<>'"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[m]));
}

window.addEventListener('hashchange', buildMasterShellRouteStructure);
window.addEventListener('DOMContentLoaded', initAuthSession);